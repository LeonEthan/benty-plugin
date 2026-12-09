#!/usr/bin/env node
/**
 * Optional local workspace sync CLI for Benty power users.
 *
 * Commands:
 *   benty-sync pull <artworkId> [--dir .]
 *   benty-sync push [--dir .]
 *
 * Env:
 *   BENTY_URL      (default https://api.benty.space/mcp; fallback MOLLY_CLOUD_URL)
 *   BENTY_API_KEY  Bearer API key or OAuth access token (fallback MOLLY_CLOUD_API_KEY)
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const cmd = args[0];
const dirIdx = args.indexOf('--dir');
const workdir = path.resolve(dirIdx >= 0 ? args[dirIdx + 1] : '.');
const mcpUrl = process.env.BENTY_URL ?? process.env.MOLLY_CLOUD_URL ?? 'https://api.benty.space/mcp';
const token = process.env.BENTY_API_KEY ?? process.env.MOLLY_CLOUD_API_KEY ?? '';

if (!token) {
  console.error('benty-sync: BENTY_API_KEY is required');
  process.exit(1);
}

async function callMcpTool(name, toolArgs) {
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
  if (!res.ok) throw new Error(`MCP HTTP ${res.status}: ${await res.text()}`);
  const rpc = await res.json();
  const textPart = rpc.result?.content?.find((c) => c.type === 'text');
  return JSON.parse(textPart?.text ?? '{}');
}

const lockPath = path.join(workdir, '.benty-sync.json');
const yamlPath = path.join(workdir, 'design.yaml');

if (cmd === 'pull') {
  const artworkId = args[1];
  if (!artworkId) {
    console.error('Usage: benty-sync pull <artworkId> [--dir <path>]');
    process.exit(1);
  }
  const got = await callMcpTool('design_get', { artworkId, includeAnnotations: true });
  if (!got.ok) {
    console.error('benty-sync pull failed:', JSON.stringify(got));
    process.exit(1);
  }
  mkdirSync(workdir, { recursive: true });
  writeFileSync(yamlPath, got.yaml ?? '', 'utf8');
  writeFileSync(
    lockPath,
    JSON.stringify(
      { artworkId: got.artworkId, revisionId: got.revisionId, canvasUrl: got.canvasUrl },
      null,
      2
    ) + '\n'
  );
  console.log(`Pulled ${got.artworkId} @ ${got.revisionId} -> ${yamlPath}`);
} else if (cmd === 'push') {
  if (!existsSync(lockPath) || !existsSync(yamlPath)) {
    console.error('benty-sync push: missing .benty-sync.json or design.yaml; run pull first.');
    process.exit(1);
  }
  const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
  const yamlText = readFileSync(yamlPath, 'utf8');
  const applied = await callMcpTool('design_apply', {
    artworkId: lock.artworkId,
    expectedRevisionId: lock.revisionId,
    yaml: yamlText,
  });
  if (!applied.ok) {
    console.error('benty-sync push failed:', JSON.stringify(applied));
    process.exit(1);
  }
  writeFileSync(
    lockPath,
    JSON.stringify(
      { artworkId: applied.artworkId, revisionId: applied.revisionId, canvasUrl: applied.canvasUrl },
      null,
      2
    ) + '\n'
  );
  console.log(`Pushed ${applied.artworkId} -> ${applied.revisionId}`);
} else {
  console.error('Usage: benty-sync <pull <artworkId> | push> [--dir <path>]');
  process.exit(1);
}
