#!/usr/bin/env node
/**
 * Optional local workspace sync CLI for Benty power users.
 *
 * Commands:
 *   benty-sync pull <artworkId> [--dir <path>]
 *   benty-sync push [--dir <path>]
 *
 * Env:
 *   BENTY_URL      (default https://api.benty.space/mcp)
 *   BENTY_API_KEY  Bearer API key or OAuth access token
 */

import { randomBytes } from 'node:crypto';
import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';

const USAGE = [
  'Usage:',
  '  benty-sync pull <artworkId> [--dir <path>]',
  '  benty-sync push [--dir <path>]',
].join('\n');

function usageError(message) {
  console.error(`benty-sync: ${message}\n${USAGE}`);
  process.exit(1);
}

function parseCliArgs(argv) {
  let dir = '.';
  const positionals = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      console.log(USAGE);
      process.exit(0);
    }
    if (arg === '--dir') {
      const next = argv[i + 1];
      if (next === undefined || next === '' || next.startsWith('-')) {
        usageError('--dir requires a <path> value');
      }
      dir = next;
      i += 1;
      continue;
    }
    if (arg.startsWith('--dir=')) {
      const val = arg.slice('--dir='.length);
      if (!val) {
        usageError('--dir requires a <path> value');
      }
      dir = val;
      continue;
    }
    if (arg.startsWith('-')) {
      usageError(`unknown option: ${arg}`);
    }
    positionals.push(arg);
  }

  const cmd = positionals[0];
  if (cmd === 'pull') {
    const artworkId = positionals[1];
    if (!artworkId || positionals.length > 2) {
      usageError('pull requires exactly one <artworkId>');
    }
    return { cmd, artworkId, workdir: path.resolve(dir) };
  }
  if (cmd === 'push') {
    if (positionals.length > 1) {
      usageError(`unexpected arguments for push: ${positionals.slice(1).join(' ')}`);
    }
    return { cmd, artworkId: undefined, workdir: path.resolve(dir) };
  }
  usageError(cmd ? `unknown command: ${cmd}` : 'command is required');
}

function parseMcpResponseBody(rawBody, contentType) {
  const isSse = contentType.includes('text/event-stream');
  if (!isSse) {
    try {
      return JSON.parse(rawBody);
    } catch (err) {
      throw new Error(
        `Invalid JSON response from MCP server: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  const events = rawBody.split(/\r?\n\r?\n/);
  const parsedMessages = [];
  for (const block of events) {
    const dataLines = [];
    for (const line of block.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).replace(/^ /, ''));
      }
    }
    if (dataLines.length === 0) continue;
    const payload = dataLines.join('\n').trim();
    if (!payload || payload === '[DONE]') continue;
    try {
      parsedMessages.push(JSON.parse(payload));
    } catch {
      // Ignore non-JSON SSE keepalive/comment frames.
    }
  }

  if (parsedMessages.length === 0) {
    throw new Error(`No JSON-RPC payload found in SSE stream: ${rawBody.slice(0, 300)}`);
  }

  const matched =
    parsedMessages.find((msg) => msg && msg.id === 1 && ('result' in msg || 'error' in msg)) ??
    [...parsedMessages].reverse().find((msg) => msg && ('result' in msg || 'error' in msg));
  if (!matched) {
    throw new Error(`SSE stream contained no JSON-RPC result or error: ${rawBody.slice(0, 300)}`);
  }
  return matched;
}

function formatToolError(parsedPayload, rawText, rpcResult) {
  if (parsedPayload && typeof parsedPayload === 'object') {
    const code = typeof parsedPayload.code === 'string' ? `[${parsedPayload.code}] ` : '';
    if (typeof parsedPayload.message === 'string' && parsedPayload.message.trim()) {
      return `${code}${parsedPayload.message.trim()}`;
    }
    return JSON.stringify(parsedPayload);
  }
  if (rawText && rawText.trim()) return rawText.trim();
  return JSON.stringify(rpcResult);
}

async function callMcpTool(mcpUrl, token, name, toolArgs) {
  const res = await fetch(mcpUrl, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
      accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name, arguments: toolArgs },
    }),
  });

  const rawBody = await res.text();
  if (!res.ok) {
    throw new Error(`MCP HTTP ${res.status}: ${rawBody.slice(0, 500)}`);
  }

  const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
  const rpc = parseMcpResponseBody(rawBody, contentType);

  if (rpc?.error) {
    const code = rpc.error.code !== undefined ? ` (${rpc.error.code})` : '';
    const message = rpc.error.message || JSON.stringify(rpc.error);
    throw new Error(`MCP RPC error${code}: ${message}`);
  }

  if (!rpc?.result || typeof rpc.result !== 'object') {
    throw new Error(`MCP response missing result: ${rawBody.slice(0, 300)}`);
  }

  const textParts = Array.isArray(rpc.result.content)
    ? rpc.result.content
        .filter((c) => c && c.type === 'text' && typeof c.text === 'string')
        .map((c) => c.text)
    : [];
  const primaryText = textParts[0] ?? '';

  let parsed = null;
  let parseErr = null;
  if (primaryText) {
    try {
      parsed = JSON.parse(primaryText);
    } catch (err) {
      parseErr = err;
    }
  }

  if (rpc.result.isError) {
    throw new Error(`MCP tool ${name} failed: ${formatToolError(parsed, primaryText, rpc.result)}`);
  }

  if (!primaryText) {
    throw new Error(`MCP tool ${name} returned no text content`);
  }
  if (parseErr || !parsed || typeof parsed !== 'object') {
    throw new Error(`MCP tool ${name} returned non-JSON text: ${primaryText.slice(0, 300)}`);
  }

  return parsed;
}

function printPendingAnnotations(got) {
  const annotations = Array.isArray(got.pendingAnnotations) ? got.pendingAnnotations : [];
  if (annotations.length === 0) return;
  const epochSuffix = typeof got.notesEpoch === 'number' ? `, notesEpoch=${got.notesEpoch}` : '';
  console.log(`Pending canvas annotations (${annotations.length}${epochSuffix}):`);
  for (const ann of annotations) {
    const num = ann.number !== undefined ? `#${ann.number}` : '#?';
    const id = ann.id ? ` [${ann.id}]` : '';
    const elements =
      Array.isArray(ann.elementIds) && ann.elementIds.length > 0
        ? ` (elements: ${ann.elementIds.join(', ')})`
        : '';
    const r = ann.region;
    const region =
      r && typeof r === 'object' ? ` [region x=${r.x}, y=${r.y}, w=${r.w}, h=${r.h}]` : '';
    const comment = typeof ann.comment === 'string' ? ann.comment : '';
    console.log(`  ${num}${id}${elements}${region}: ${comment}`);
  }
}

function assertNotSymlink(targetPath) {
  let lst = null;
  try {
    lst = lstatSync(targetPath);
  } catch (err) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'ENOENT') {
      return;
    }
    throw err;
  }
  if (lst.isSymbolicLink()) {
    throw new Error(`Refusing symlink target: ${targetPath}`);
  }
}

function writeFileAtomic(targetPath, content, mode = 0o644) {
  assertNotSymlink(targetPath);
  const dir = path.dirname(targetPath);
  mkdirSync(dir, { recursive: true });
  const tmpPath = path.join(
    dir,
    `.${path.basename(targetPath)}.tmp-${process.pid}-${randomBytes(4).toString('hex')}`
  );
  try {
    writeFileSync(tmpPath, content, { encoding: 'utf8', mode });
    chmodSync(tmpPath, mode);
    renameSync(tmpPath, targetPath);
  } catch (err) {
    rmSync(tmpPath, { force: true });
    throw err;
  }
}

async function main() {
  const { cmd, artworkId, workdir } = parseCliArgs(process.argv.slice(2));
  const mcpUrl = process.env.BENTY_URL || 'https://api.benty.space/mcp';
  const token = process.env.BENTY_API_KEY || '';

  if (!token) {
    console.error('benty-sync: BENTY_API_KEY is required');
    process.exit(1);
  }

  const lockPath = path.join(workdir, '.benty-sync.json');
  const yamlPath = path.join(workdir, 'design.yaml');
  assertNotSymlink(lockPath);
  assertNotSymlink(yamlPath);

  if (cmd === 'pull') {
    const got = await callMcpTool(mcpUrl, token, 'design_get', {
      artworkId,
      includeAnnotations: true,
    });
    if (!got.ok) {
      throw new Error(`pull failed: ${formatToolError(got, '', got)}`);
    }
    writeFileAtomic(yamlPath, got.yaml ?? '', 0o644);
    writeFileAtomic(
      lockPath,
      JSON.stringify(
        {
          artworkId: got.artworkId,
          revisionId: got.revisionId,
          ...(typeof got.notesEpoch === 'number' ? { notesEpoch: got.notesEpoch } : {}),
        },
        null,
        2
      ) + '\n',
      0o600
    );
    console.log(`Pulled ${got.artworkId} @ ${got.revisionId} -> ${yamlPath}`);
    printPendingAnnotations(got);
  } else if (cmd === 'push') {
    if (!existsSync(lockPath) || !existsSync(yamlPath)) {
      throw new Error('push failed: missing .benty-sync.json or design.yaml; run pull first.');
    }
    assertNotSymlink(lockPath);
    assertNotSymlink(yamlPath);
    const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
    const yamlText = readFileSync(yamlPath, 'utf8');
    const applied = await callMcpTool(mcpUrl, token, 'design_apply', {
      artworkId: lock.artworkId,
      expectedRevisionId: lock.revisionId,
      yaml: yamlText,
    });
    if (!applied.ok) {
      throw new Error(`push failed: ${formatToolError(applied, '', applied)}`);
    }
    const preservedNotesEpoch =
      typeof applied.notesEpoch === 'number'
        ? { notesEpoch: applied.notesEpoch }
        : typeof lock.notesEpoch === 'number'
          ? { notesEpoch: lock.notesEpoch }
          : {};
    writeFileAtomic(
      lockPath,
      JSON.stringify(
        {
          artworkId: applied.artworkId,
          revisionId: applied.revisionId,
          ...preservedNotesEpoch,
        },
        null,
        2
      ) + '\n',
      0o600
    );
    console.log(`Pushed ${applied.artworkId} -> ${applied.revisionId}`);
  }
}

main().catch((err) => {
  console.error(`benty-sync: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
