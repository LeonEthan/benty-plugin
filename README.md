# Benty MCP & Design Skill (Codex App & Antigravity App)

Zero local rendering runtime or font bundle is shipped here. All validation, hosted editable Bento canvas, sandboxed Chromium rendering, CJK font hosting, and encrypted BYOK **image services** run on Benty (`benty.space`). **Benty does not provide LLM model service** — all reasoning runs in your own Codex App or Antigravity App agent.

## 1. AI-Native Install (Paste Directly Into Your Agent)

No manual config editing required. Paste the prompt for your app directly into your Agent:

### Codex App

```text
Install Benty MCP and its design skill for me in Codex:
1. Add the remote Streamable HTTP MCP server "benty" with url = "https://api.benty.space/mcp" to ~/.codex/config.toml (use OAuth 2.1 browser sign-in by default, or bearer_token_env_var = "BENTY_API_KEY" if I provide a key).
2. Download https://raw.githubusercontent.com/LeonEthan/benty-plugin/main/skills/benty/SKILL.md to ~/.codex/skills/benty/SKILL.md.
3. Confirm once installed so I can reload Codex App and start designing with Benty.
```

### Antigravity App

```text
Install Benty MCP and its design skill for me in Antigravity:
1. Add the remote Streamable HTTP MCP server "benty" with "url": "https://api.benty.space/mcp" under "mcpServers" in ~/.gemini/config/mcp_config.json.
2. Download https://raw.githubusercontent.com/LeonEthan/benty-plugin/main/skills/benty/SKILL.md to ~/.gemini/config/skills/benty/SKILL.md.
3. Confirm once installed so I can reload Antigravity App and start designing with Benty.
```

## 2. Account & Credentials

Open `https://api.benty.space/console` (or `https://benty.space`) to:
- Sign in or onboard your **Benty MCP** workspace (`$12 USD / month` after a 3-day card-required trial);
- Store allowlisted BYOK **image** keys (`gemini`, `openrouter`, `openai`, `dashscope`) with AES-256-GCM encryption;
- Copy 1-click Agent setup prompts for Codex App and Antigravity App.

Benty supports **MCP OAuth 2.1 PKCE** (`/.well-known/oauth-protected-resource`) as well as Bearer API keys (`BENTY_API_KEY`).

<details>
<summary>Manual Setup (Developers)</summary>

### Codex App / CLI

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

Copy `skills/benty/SKILL.md` into `~/.codex/skills/benty/SKILL.md`.

> **Codex Sandbox Note**: Under Codex's default `workspace-write` sandbox (`network_access=false`), local reference images ≤ 2 MiB can be uploaded via `design_asset_upload_inline`. For assets 2–16 MiB, enable network access so the shell can `curl -T` to the presigned staging URL.

### Antigravity App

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

</details>

## 3. Obsidian Studio Workbench (Poster & Amazon A+ 970px)

- Every artwork creation or revision returns both `canvasUrl` and `embedCanvasUrl` on `https://canvas.benty.space/a/...` (`#token=...`, scrubbed from the URL bar on load).
- **Layout-First (`0 GEN`) or Direct Generate**: design Swiss 6-column poster layouts (`3:4`, `1:1`, `9:16`) or 5-module **Amazon A+ 970px** e-commerce pages (including native editable `chart` and `table` blocks) with zero image generation before committing pixels, or generate directly into the Obsidian darkroom.
- **One-Click Layer Decomposition & Banana 3 Flow**: decompose generated photos into an RGBA foreground subject + clean background plate, toggle **Flow** physical depth+normal SVG conforming (`成图 / 分屏 / UV`), drag subjects freely, and run **Non-Destructive Relight/Refine** (`0.00%` outside-halo drift) that automatically unfreezes back to live editable layers whenever you move an element—no re-decomposition needed.
- **S/L/P Reference Lineage & Circle-to-Edit**: lock Subject / Lighting / Palette chips across A+ modules, re-sync only drifted modules, or freehand-circle `@区域N` directly on canvas to edit locally or send straight back to your Agent.
- **Codex App / Antigravity App side preview**: open `embedCanvasUrl` in the built-in preview panel for compact single-row controls, collapsible Studio Rail, bottom-sheet Notes/History drawer, and side-by-side drag-and-drop editing.
- **SEP-1865 MCP Apps hosts**: call `design_open_canvas` to render the interactive Obsidian Workbench inline via `ui://benty/canvas`, with one-click **Send to Agent** feedback directly back to chat.
- Optional local YAML sync:
  ```sh
  BENTY_API_KEY="benty_live_..." node bin/benty-sync.mjs pull <artworkId>
  BENTY_API_KEY="benty_live_..." node bin/benty-sync.mjs push
  ```
