# Benty Nightly MCP & Design Skill (Codex App & Antigravity App)

> **Nightly Preview Channel (`benty-nightly` v0.6.0-nightly.20261230.f17f4d1)** targeting `https://api.benty.space/mcp`.
> Keep stable `benty` and `benty-nightly` mutually exclusive in the same host session so your Agent does not load duplicate MCP tools or skills. For the stable release, use the `main` branch of `LeonEthan/benty-plugin`.

Benty uses the built-in image tool available in your signed-in Codex App or Antigravity App session by default. Connect your Benty workspace once. Generating images with your app requires no separate image provider login or API key. Availability and limits depend on the host session. If the tool is unavailable, continue with editable layouts or your own images. Benty never switches to a paid API automatically.

Benty hosts editable canvases, cloud asset storage, version management (revision history & restore), CJK fonts, Chromium rendering and export. Your agent handles reasoning. Image generation and editing are performed by Codex App or Antigravity App inside the host app; Benty only receives finished images and handles the canvas, rendering, and exports.

## 1. AI-Native Install (Paste Directly Into Your Agent)

No manual config editing required. Paste the prompt for your app directly into your Agent:

### Codex App

```text
Install Benty Nightly MCP and its design skill for me in Codex:
1. Add the remote Streamable HTTP MCP server "benty-nightly" with url = "https://api.benty.space/mcp" to ~/.codex/config.toml (use OAuth 2.1 browser sign-in by default, or bearer_token_env_var = "BENTY_API_KEY" if I provide a key).
2. Download https://raw.githubusercontent.com/LeonEthan/benty-plugin/nightly/skills/benty-nightly/SKILL.md to ~/.codex/skills/benty-nightly/SKILL.md, plus its references https://raw.githubusercontent.com/LeonEthan/benty-plugin/nightly/skills/benty-nightly/references/aplus-golden-patterns.md and https://raw.githubusercontent.com/LeonEthan/benty-plugin/nightly/skills/benty-nightly/references/aplus-dual-playbooks.md into ~/.codex/skills/benty-nightly/references/.
3. Confirm once installed so I can reload Codex App and start testing Benty Nightly (disable stable `benty` first so duplicate tools are not active).
```

### Antigravity App

```text
Install Benty Nightly MCP and its design skill for me in Antigravity:
1. Add the remote Streamable HTTP MCP server "benty-nightly" with "url": "https://api.benty.space/mcp" under "mcpServers" in ~/.gemini/config/mcp_config.json (use OAuth 2.1 browser sign-in by default, or an Authorization Bearer header if I provide a key).
2. Download https://raw.githubusercontent.com/LeonEthan/benty-plugin/nightly/skills/benty-nightly/SKILL.md to ~/.gemini/config/skills/benty-nightly/SKILL.md, plus its references https://raw.githubusercontent.com/LeonEthan/benty-plugin/nightly/skills/benty-nightly/references/aplus-golden-patterns.md and https://raw.githubusercontent.com/LeonEthan/benty-plugin/nightly/skills/benty-nightly/references/aplus-dual-playbooks.md into ~/.gemini/config/skills/benty-nightly/references/.
3. Confirm once installed so I can reload Antigravity App and start testing Benty Nightly (disable stable `benty` first so duplicate tools are not active).
```

## 2. Direct Studio Canvas, Account & Credentials

- **Direct Studio Canvas**: open `https://api.benty.space/studio` to jump straight into a clean blank canvas — choose Poster (`3:4`, `1:1`, `9:16`, `16:9`, `A4`) or official Amazon A+ (`970×3000`, `970×2700`, `970×1800`, `970×600`, `970×300`, Premium `1464×600`/`1464×3000`/`1464×4200`/`600×450`, Brand Story `1464×625`/`463×625`) presets or custom dimensions right on the canvas, with Smart Reflow resizing and compliant per-module ZIP export anytime.
- **Studio Console**: open `https://api.benty.space/console` (or `https://benty.space`) to:
  - Sign in or create a permanent **Free** Benty MCP workspace (`$0`, available now, no payment card needed) and check **Pro** (**Coming Soon**, checkout not open yet) status;
  - Copy 1-click Agent setup prompts for Codex App and Antigravity App;
  - Manage or delete any previously saved legacy image API keys (direct external image API calls are disabled; previously saved keys are not used by Benty to call image models).

### Plans & Quotas

- **Free (`$0`, permanent, available now, no payment card needed)**: full remote MCP, Hosted Bento Canvas, previews with no size limit, **120 billable MCP work calls / UTC month**, **3 active artworks**, **40 user-initiated cloud renders / month**, **1× exports only (watermark-free)**, and **250 MiB storage** (excluding export files).
- **Pro (Coming Soon)**: paid checkout is not open yet. Pricing, quotas, and commercial terms will be published before launch.
- **Usage & cloud render counting (UTC monthly reset)**: Free includes **120 billable MCP work calls** and **40 user-initiated cloud renders** per UTC calendar month. One monthly cloud render counts only a user-initiated preview or export of a finished image (including `design_export_modules`, which renders once and packages sliced A+ modules into a single ZIP for 1 render total, not per module). Canvas thumbnails, version comparisons, and annotation snapshots do not count. Monthly quotas reset on the UTC calendar month.
- **Email verification**: account signup collects an email address, and email verification is required before user-initiated previews and exports.
- **Image generation scope**: Benty does not include AI image generation or image editing in any subscription or plan, does not require BYOK image keys, does not sell managed image credits or resell third-party LLM/image model services, and never switches to a paid API automatically. Benty's Skill can request image generation or editing through the host app's built-in image tools. OpenAI has announced Images 2.6 in Codex, and Google has announced Nano Banana 3 in Antigravity for eligible personal Google accounts. The host determines model availability, billing, and the version used in each session. Generation and editing run in the signed-in host app, and the resulting images are imported into Benty's editable canvas. See [Pricing](https://benty.space/pricing) and [Terms of Service](https://benty.space/terms) for full scope and Acceptable Use rules.

Benty supports **MCP OAuth 2.1 PKCE** (`/.well-known/oauth-protected-resource`) as well as Bearer API keys (`BENTY_API_KEY`).

<details>
<summary>Native Plugin CLI & Manual Setup (Developers)</summary>

### Native Plugin Install (Recommended for Local Testing & CLI)

#### Codex App / CLI (via Marketplace)

From GitHub:

```sh
codex plugin marketplace add LeonEthan/benty-plugin --ref nightly
codex plugin add benty-nightly@benty-nightly-marketplace
```

Or from a local plugin checkout directory:

```sh
codex plugin marketplace add /path/to/benty-plugin-nightly
codex plugin add benty-nightly@benty-nightly-marketplace
```

#### Antigravity App / CLI (via Native Plugin Bundle)

Validate and install directly from GitHub or a local plugin checkout directory:

```sh
agy plugin validate --strict /path/to/benty-plugin-nightly
agy plugin install /path/to/benty-plugin-nightly
```

Or install directly from GitHub:

```sh
agy plugin install https://github.com/LeonEthan/benty-plugin/tree/nightly
```

### Manual MCP + Skill Setup

#### Codex App / CLI

```sh
export BENTY_API_KEY="benty_live_..."
codex mcp add benty-nightly \
  --url https://api.benty.space/mcp \
  --bearer-token-env-var BENTY_API_KEY
```

Or add to `~/.codex/config.toml`:

```toml
[mcp_servers.benty-nightly]
url = "https://api.benty.space/mcp"
bearer_token_env_var = "BENTY_API_KEY"
```

Copy `skills/benty-nightly/SKILL.md` into `~/.codex/skills/benty-nightly/SKILL.md` and `skills/benty-nightly/references/*.md` into `~/.codex/skills/benty-nightly/references/`.

> **Codex Sandbox Note**: Under Codex's default `workspace-write` sandbox (`network_access=false`), local reference images ≤ 2 MiB can be uploaded via `design_asset_upload_inline`. For assets 2–16 MiB, enable network access so the shell can `curl -T` to the presigned staging URL.

#### Antigravity App

Add Benty as a remote Streamable HTTP MCP server in `~/.gemini/config/mcp_config.json`:

```json
{
  "mcpServers": {
    "benty-nightly": {
      "url": "https://api.benty.space/mcp"
    }
  }
}
```

Copy `skills/benty-nightly/SKILL.md` into `~/.gemini/config/skills/benty-nightly/SKILL.md` and `skills/benty-nightly/references/*.md` into `~/.gemini/config/skills/benty-nightly/references/` (or `.agents/skills/benty-nightly/` in your workspace).

### Local Development Override

To test against a local self-hosted Benty server at `http://127.0.0.1:4080/mcp`:

- For `benty-sync.mjs`, set `BENTY_URL="http://127.0.0.1:4080/mcp"` alongside `BENTY_API_KEY`.
- For native plugin testing in Codex App / Antigravity App, create a temporary copy of this plugin directory, point `mcp.json` (and `mcp_config.json`) to `http://127.0.0.1:4080/mcp`, and install from that temporary copy without modifying the published manifest.

</details>

## 3. Obsidian Studio Workbench (Poster & Amazon A+ 970px)

- Every artwork creation or revision returns both `canvasUrl` and `embedCanvasUrl` on `https://canvas.benty.space/a/...` (`#token=...`, scrubbed from the URL bar on load).
- **Dual Amazon A+ 970px Playbooks & Poster Workbench**: design Swiss 6-column poster layouts (`3:4`, `1:1`, `9:16`) or product-driven **Amazon A+ 970px** e-commerce pages (`aplusPlan` with verified `970×600` / `970×300` static image modules, `moduleOrder` in-place module reordering, omitting ungrounded spec tables and keeping text, charts, and tables independently editable). Routes by user intent: **Bottom-up (Layout-First `0 GEN`)** borrows reference structure with zero image generation before layout approval, then fills slots sequentially with S/L/P references or user-supplied photos; **Top-down (Full-Visual-First)** generates a cohesive full-length visual draft first via the host app's built-in image tool, preserves the master visual for comparison, and slices/reconstructs editable backgrounds, key product cutouts, and text layers via `design_aplus_ingest_master` (with honest feasibility/limitation checks and Bottom-up fallback).
- **Single-Render Multi-Module ZIP Export (`design_export_modules`)**: render an Amazon A+ revision once, slice each validated `970×600` / `970×300` module in order into a downloadable ZIP (`1` cloud render per export total; watermark-free `1×` on Free) for manual upload in Amazon Seller Central A+ Content Manager (Benty exports static images only and does not automatically submit to Amazon).
- **Layer Inspection, Surface Flow & Photometric Relight**: pre-scan and suggest candidate regions via `design_decompose_scan` and `design_suggest_layers`, generate or separate image layers in Codex App or Antigravity App via the host app's built-in image tool and upload them into editable canvas layers (direct server-side `design_layer_decompose` is disabled with `DIRECT_IMAGE_MODEL_DISABLED`), toggle local **Surface Flow** physical depth-and-normal SVG conforming (`Final / Split / UV`), and run local **Photometric Relight/Refine** (`0.00%` outside-halo drift) while keeping underlying layers editable.
- **S/L/P Reference Lineage & Brush Region Masks**: lock Subject / Lighting / Palette chips across A+ modules, re-sync only drifted modules, or paint a region mask directly on canvas (**Save region**) so your next prompt in Codex App or Antigravity App targets that exact area.
- **Right-Side-Panel MCP App Workbench**: `design_open_canvas` is the single side-panel launcher (`ui://benty/canvas`) in Codex App (right-panel tab) and Antigravity App (`aux_pane` with `hideFloatingComposer: true`, shared `tabKey: "resourceUri"`). `design_create` creates workspace artworks quietly so validation retries and secondary deliverables never spawn extra tabs; call `design_open_canvas({ artworkId })` once for the primary canvas (always the editable Amazon A+ canvas when a multi-deliverable task includes A+). The canvas removes floating chat bars and selection toolbars so you type all design prompts in your native host chat, while layer selections, brush mask saves, and direct edits stream live via SSE and sync silently via `ui/update-model-context`. CLI sessions and non-MCP-App hosts fall back to `embedCanvasUrl` in a side browser or `canvasUrl` in your system default browser.
- Optional local YAML sync:
  ```sh
  BENTY_API_KEY="benty_live_..." node bin/benty-sync.mjs pull <artworkId>
  BENTY_API_KEY="benty_live_..." node bin/benty-sync.mjs push
  ```
