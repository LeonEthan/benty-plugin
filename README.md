# Benty Thin Plugin (Claude Code & Codex)

Zero local rendering runtime or font bundle is shipped in this plugin. All validation, deterministic layout scaffolding, sandboxed Chromium rendering, CJK font hosting, and managed/BYOK **image services** run on Benty (`benty.space`). **Benty does not provide LLM model service** — all LLM reasoning runs in your own Claude Code or Codex agent, and paid subscriptions/Credits apply strictly to Image Services (generation, editing, high-res exports).

## 1. Account & Credentials

Open `https://api.benty.space/console` (or `https://benty.space`) to:
- Create a beta account or sign in with your API key (`BENTY_API_KEY`);
- Manage allowlisted BYOK **image** keys (`openrouter`, `openai`, `dashscope`);
- Inspect Image Credits balance, ledger entries, and upgrade links.

Benty also supports **MCP OAuth 2.1 PKCE** (`/.well-known/oauth-protected-resource`), so OAuth-capable clients can authorize directly in the browser without manually copying an API key.

## 2. Claude Code

### Option A: Install as a Claude Code Plugin (recommended)

Inside Claude Code, add the Benty marketplace and install the plugin, then authorize via OAuth 2.1 when prompted:

```sh
/plugin marketplace add LeonEthan/benty-plugin
/plugin install benty@benty-marketplace
```

Alternatively, clone `https://github.com/LeonEthan/benty-plugin` and point Claude Code at the repository root (contains `.claude-plugin/plugin.json`, `.mcp.json`, and `skills/benty/SKILL.md`).

### Option B: Direct MCP Registration

```sh
export BENTY_API_KEY="benty_live_..."
claude mcp add --transport http benty https://api.benty.space/mcp \
  --header "Authorization: Bearer $BENTY_API_KEY"
```

## 3. Codex CLI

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

Copy `skills/benty/SKILL.md` into your Codex skills directory.

> **Codex Sandbox Note**: Under Codex's default `workspace-write` sandbox (`network_access=false`), local reference images ≤ 2 MiB can be uploaded via `design_asset_upload_inline`. For assets 2–16 MiB, enable network access so the shell can `curl -T` to the presigned staging URL.

## 4. Hosted Canvas Collaboration & Optional Local Sync

- Every artwork creation or revision returns a short-lived capability `canvasUrl` on `https://canvas.benty.space/a/...` (`#token=...`, scrubbed from the URL bar on load).
- Inside the hosted Benty Canvas, open the **Notes** drawer to pin regions, submit feedback, and click **Copy Prompt for Claude Code / Codex** (`artworkId`, `expectedRevisionId`, `expectedNotesEpoch`, `clearAnnotationIds`).
- Open the **History** drawer to **Hold Compare** any previous revision or **Restore** with CAS protection.
- Optional local YAML sync:
  ```sh
  BENTY_API_KEY="benty_live_..." node bin/benty-sync.mjs pull <artworkId>
  BENTY_API_KEY="benty_live_..." node bin/benty-sync.mjs push
  ```
