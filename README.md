# Benty Thin Plugin (Codex App & Antigravity App)

Zero local rendering runtime or font bundle is shipped in this plugin. All validation, hosted editable Bento canvas, sandboxed Chromium rendering, CJK font hosting, and encrypted BYOK **image services** run on Benty (`benty.space`). **Benty does not provide LLM model service** — all reasoning runs in your own Codex App or Antigravity App agent.

## 1. Account & Credentials

Open `https://api.benty.space/console` (or `https://benty.space`) to:
- Sign in or onboard your **Benty MCP** workspace (`$12 USD / month` after a 3-day card-required trial);
- Store allowlisted BYOK **image** keys (`openrouter`, `openai`, `dashscope`) with AES-256-GCM encryption;
- Copy connection snippets for Codex App and Antigravity App.

Benty supports **MCP OAuth 2.1 PKCE** (`/.well-known/oauth-protected-resource`) as well as Bearer API keys (`BENTY_API_KEY`).

## 2. Codex App / CLI

```sh
export BENTY_API_KEY="benty_live_..."
codex mcp add benty \
  --url https://api.benty.space/mcp \
  --bearer-token-env-var BENTY_API_KEY
```

Or add to `~/.codex/config.toml`:

```toml
[mcp_servers.benty]
url = "https://api.benty.space/mcp"
bearer_token_env_var = "BENTY_API_KEY"
```

Copy `skills/benty/SKILL.md` into your Codex skills directory (`~/.codex/skills/benty/SKILL.md`).

> **Codex Sandbox Note**: Under Codex's default `workspace-write` sandbox (`network_access=false`), local reference images ≤ 2 MiB can be uploaded via `design_asset_upload_inline`. For assets 2–16 MiB, enable network access so the shell can `curl -T` to the presigned staging URL.

## 3. Antigravity App

Add Benty as a remote Streamable HTTP MCP server in `~/.gemini/config/mcp_config.json`:

```json
{
  "mcpServers": {
    "benty": {
      "url": "https://api.benty.space/mcp"
    }
  }
}
```

Copy `skills/benty/SKILL.md` into `~/.gemini/config/skills/benty/SKILL.md` (or `.agents/skills/benty/SKILL.md` in your workspace).

## 4. In-App Drag-and-Drop Canvas & Optional Local Sync

- Every artwork creation or revision returns both `canvasUrl` and `embedCanvasUrl` on `https://canvas.benty.space/a/...` (`#token=...`, scrubbed from the URL bar on load).
- **Codex App / Antigravity App side preview**: open `embedCanvasUrl` in the built-in preview panel for compact single-row controls, bottom-sheet Notes/History drawer, and side-by-side drag-and-drop layer editing.
- **SEP-1865 MCP Apps hosts**: call `design_open_canvas` to render the interactive canvas inline via `ui://benty/canvas`, with one-click **Send to Agent** feedback directly back to chat.
- Optional local YAML sync:
  ```sh
  BENTY_API_KEY="benty_live_..." node bin/benty-sync.mjs pull <artworkId>
  BENTY_API_KEY="benty_live_..." node bin/benty-sync.mjs push
  ```
