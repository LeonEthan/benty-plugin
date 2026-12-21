---
name: benty-nightly
description: "[Nightly] Use Benty for editable posters, key visuals, Amazon A+ pages, canvas commands and image edits. Discover and use the current Codex or Antigravity session’s built-in image tool by default."
---

# Benty Studio (Nightly)

> Nightly channel `benty-nightly` (`v0.6.0-nightly.20261221.4153967`, MCP endpoint `https://api.benty.space/mcp`). Keep stable `benty` disabled in the same host session so duplicate tools and skills are not loaded simultaneously.

Keep type, images, charts and tables individually editable. Use Benty MCP for the canvas, asset storage, version management, previews and export. Keep the existing Benty connection.

## Fast-Path Execution (Minimize Round-Trips)

- **1-call upload + trim/matting (`/mcp/upload`)**: `design_create`/`design_get` return private `uploadEndpoint` + `uploadToken` (never echo tokens). Always use a **unique canonical `filename`** matching `^[A-Za-z0-9][A-Za-z0-9._-]{0,109}$` (no `..`, no `platform-font-` prefix; reuse only on identical-byte retries—characters outside `[A-Za-z0-9._-]` normalize to `_` and can overwrite sibling layers). Upload via `curl -sS -f -X POST -H "Authorization: Bearer $UPLOAD_TOKEN" -F "file=@/abs/path.png" "$UPLOAD_ENDPOINT?filename=layer_v1.png&trim=1"` (parallelize with `& wait`).
  - **Native Transparent RGBA PNG First**: Codex (`image_gen`) sets `transparent_background: true`; Antigravity (`image-generator`/`generate_image`) prompts for true transparent RGBA PNG (`alpha=0`, no white/green/checkerboard). Ignore white preview warnings—upload with `&trim=1` (or `&matting=auto_border&trim=1`) and check `hasAlpha`/`trimmedBounds` (no Python/PIL matting scripts).
  - **Opaque fallback**: if `hasAlpha: false`, call `design_asset_process(artworkId, sourceAssetPath, filename, matting: { mode: "auto_border" | "chroma_green" })` (unique `filename`) or chroma-green + `&matting=chroma_green&despill=1&trim=1`.
  - **1-call single-layer edit**: append `&trim=1&patchElementId=<id>&expectedRevisionId=<rev>` (optional `&patchBoundsFromTrim=1`, `&clearAnnotationIds=<id>&expectedNotesEpoch=<n>`).
- **Skip redundant rounds**:
  - Skip `design_format` for simple `image`/`text` edits (`{ id, kind: "image", src: "media/...", bounds: [x, y, w, h], fit: "cover"|"contain"|"fill", zIndex }`; no unsupported fields like `name`).
  - Skip `design_decompose_scan(artworkId, includeImage: true)` if attached in chat; skip `design_image_brief` for standalone edits with a local file.
  - For multi-layer splits: generate in parallel, upload in ONE parallel `curl` call (unique filenames), commit ALL layers in ONE `design_patch`. Skip separate `update_steps` turns and `design_render_preview` after simple verified swaps.
- **Live Canvas Lock**: lock targets before long generation/splits via `design_get(artworkId, activity: { phase: "generating"|"splitting"|"scanning", label, targetElementIds })` or `design_agent_status`; commits unlock automatically.

## Image generation and editing in the current app

1. Discover session tools first: Codex `image_gen`, Antigravity `image-generator`/`generate_image`, or host equivalent. Use its signed-in session; never probe with a generation. Layout, copy/table edits, and plan/billing questions need **zero** image calls.
2. For blueprint slots (`slotId` or `mode: "empty"|"drift"`) or server-only references, call read-only `design_image_brief` (`artworkId`, `hostImageTool`: `image_gen`|`image-generator`|`generate_image`|`other`|`unavailable`). `generated: false` is not finished. On `check_host_tools`, discover now; on `up_to_date`, stop.
   - Legacy wrappers: only call slot wrappers (`design_slot_generate`, `design_slots_sync` → place via `design_slot_place`) or standalone wrappers (`design_asset_generate`, `design_asset_edit` → place via `design_patch`, never `design_slot_place`) when advertised with `generationMode: "host_native"`; otherwise use the host tool directly. `generationMode: "byok"` is disabled (`DIRECT_IMAGE_MODEL_DISABLED`).
3. Invoke the built-in tool with prompt, ratio, and references (keep editable copy out of pixels; prefer transparent RGBA PNG for cutouts). For slot edits, pass `currentImagePath` as source (distinct from reference chips). For brush commands (`design_pull_commands`), pass base layer + transparent markup PNG (`ImagePaths` [max 3] on Antigravity; `referenced_image_paths` [max 5] on Codex), preserving unmarked areas.
4. Upload outputs (≤ 16 MiB) with a **unique canonical `filename`** (reuse only on identical-byte retries): prefer `POST /mcp/upload`; fallback `design_assets_stage` (1–12 files) or `design_asset_upload_intent` → parallel `PUT` (`headers`, no extra auth, keep signed URLs private) → `design_patch(artworkId, expectedRevisionId, confirmUploads)` / `design_asset_upload_confirm(uploadId, matting?)`; offline `design_asset_upload_inline` (≤ 2 MiB, supports `matting`).
5. For slots call `design_slot_place` with `assetPath`, `expectedAssetSha256` (from upload confirm), `expectedSourceSha256` set to the brief's `currentImageSha256` (when present), `artworkId`, `slotId`, `prompt` (`basePrompt`), `expectedReferenceSig` (`referenceSig`), and latest `expectedRevisionId`. On `REVISION_CONFLICT`, `REFERENCE_CONFLICT`, or `ASSET_CONFLICT`, re-read via `design_get` / refresh `design_image_brief` and **reuse the existing output only if target slot, `currentImageSha256`, active `referenceSig`, and intended edit remain compatible**—if a human replaced the image or changed references, stop and reconcile/regenerate instead of submitting stale pixels with refreshed signatures. For standalone images use `design_patch` or `/mcp/upload?patchElementId=...`.
6. If the host image tool is unavailable, denied, or out of quota, explain the limitation, keep the editable layout usable, and offer user-supplied images or retry later. Never ask for an API key, suggest BYOK/managed image Credits, auto-switch to a paid API, or read credentials (`DIRECT_IMAGE_MODEL_DISABLED`).

## Zero-Friction Launch & Resume

- **Direct Skill Launch / Open Benty Studio / Open Canvas**: On bare invocation without a brief (`"Open Benty Studio"`, `"Open canvas"`, bare skill chip):
  - **Call zero-arg `design_open_canvas({})` in 1 single tool call.** The server reopens the latest active artwork or creates a blank white canvas (`#FFFFFF`, `1080×1440`) if empty, handling active-artwork quota fallback server-side. Never invent demo copy and never stop at a text-only menu.
- **Route by Request Type**:
  - **Amazon A+ brief**: Prioritize `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, title, headline, subtitle)` (`0 GEN` editable wireframe with verified `970×600`/`970×300` static modules) and follow **Playbook B** — do **not** call any image generation tool before the user confirms the layout.
  - **New blank canvas or explicit Poster / Key Visual brief**: Call `design_create(scenario: "poster", layoutFirst: false, width: 1080, height: 1440, backgroundColor: "#FFFFFF")` (or explicit dimensions / `sizeSpecifiedByAgent: true`). Both `design_open_canvas` and `design_create` advertise `ui://benty/canvas`, opening the right side panel directly. For posters, pass `layoutFirst: true` (real `title`/`headline`/`subtitle`) only when explicitly asked for a wireframe blueprint.
- **Resume a Specific Canvas**: Call `design_list_artworks(limit: 5)` when no `artworkId` is given, then `design_open_canvas({ artworkId })` (use `design_get(artworkId, summaryOnly: true)` for metadata/summary, or `design_get(artworkId)` / `elementIds` when YAML is needed). Studio Hub: `https://api.benty.space/studio` (`?new=1` for blank canvas).
- **Smart Canvas Resize**: Call `design_resize` (`width`, `height`, `mode: "smart"|"center"`, or `presetId` like `"poster_3_4"`/`"aplus_hero"`); supports `clearAnnotationIds` + `expectedNotesEpoch` and returns `resizeWarnings`.

## Two Core Playbooks on One Workbench

### Playbook A — Poster & Key Visual (`3:4`, `1:1`, `9:16`)
1. **Optional Layout-First (`0 GEN`)**: Only when requested, call `design_create(scenario: "poster", layoutFirst: true, aspectRatio: "3:4"|"1:1"|"9:16", title, headline, subtitle)` or `design_layout_blueprint`.
2. **Generate/edit visuals** in the host app; upload with unique filenames and place in dedicated layers keeping previous media for undo.
3. **Pre-Scan & Layer Decomposition**: Use `design_decompose_scan(artworkId, includeImage: true)` (if not attached in chat) and `design_suggest_layers` to publish candidate boxes to Split mode. Direct Gemini extraction (`mode: "gemini"`) is disabled (`DIRECT_IMAGE_MODEL_DISABLED`). Generate separated layers in parallel (clean background + transparent RGBA PNG foregrounds), upload in parallel via `/mcp/upload?trim=1` (unique canonical filenames), commit in one `design_patch`.
4. **Surface conforming & Relighting**: `design_surface_analyze(artworkId, surfaceElementId, perceptionMode: "heuristic")` → `design_surface_bind(artworkId, surfaceElementId, decalElementId)` → optional `design_surface_harmonize(artworkId, surfaceElementId, mode: "photometric")`; `design_composition_refine(artworkId, mode: "photometric")` for contact shadows (`"gemini"` mode is disabled).

### Playbook B — Amazon A+ 970px E-Commerce Landing Page
- **Full-Bleed Editorial Visual Standard**: Never paste inset rectangular photo boxes on flat solid backgrounds or clunky card stacks. Generate every visual slot via the host image tool as ratio-matched edge-to-edge photography, macro texture, or lifestyle scenes with clean negative space on the text side (never bake editable text/labels into pixels). Mix full-bleed modules in `aplusPlan.modules`: `feature_mosaic` (60/40 Bento), `feature_triptych` (3-col), `scene_grid_2x2` (2×2 capsules; pass `tiles`), `hero_banner`, `feature_split`, `feature_dual`, `lifestyle_showcase`, `callout_banner`; use `spec_table`/`comparison_chart` only for verified specs/metrics.
1. **Brief → Grounded Narrative Outline (Zero Fabrication)**:
   - Use user-supplied product photos, verified facts/specs, audience, and selling points to plan an Amazon Standard (Basic) A+ static-image page (`970×600` `standard_image_header_with_text` and `970×300` `standard_image_text_overlay`, recommended ≤ 5 modules per ASIN, max 6).
   - Include `specTable`/`chartData` **only** for verified specs/metrics; for visual/lifestyle products without numeric specs, plan visual screens and omit ungrounded tables and charts.
   - **Never fabricate unknown product specs**, dimensions, wattage, ratings, clinical claims, certifications, warranties, or competitor numbers; ask or omit missing facts.
2. **Layout-First Editable Wireframe (`0 GEN`) & Confirmation Gate**:
   - Call `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, title, headline, subtitle)` (or `design_layout_blueprint(artworkId, scenario: "aplus", aplusPlan, ...)` on an empty canvas) passing `aplusPlan` (`arrangement`: `"story_showcase"`|`"feature_breakdown"`|`"spec_comparison"`|`"custom"`, `productName`, `brandName`, `sellingPoints`, optional `lifestyleScene`/`callout`/`theme`/`modules`, and verified `specTable`/`chartData` only when supplied).
   - Reorder structured modules safely before or between edits via `design_layout_blueprint(artworkId, expectedRevisionId, scenario: "aplus", moduleOrder)` (preserves stable `moduleId`, `slotIds`, copy, and placed images). Use `design_patch` (`merge`/`set`/`remove`) for copy/table edits (`reorder` only changes z-stacking and requires all element IDs; on legacy drafts without `aplusPlan`, reflow `bounds` `y` and shrink `design_patch` `root.size` after removing modules).
   - **Mandatory Confirmation Gate**: Present the outline and editable wireframe and wait for user approval of copy, module order, and slots. **Never call any host image generation tool before the user confirms the layout.**
3. **Post-Approval Phase 1 — Hero Visual & S/L/P Reference Lock**:
   - Establish `slot_hero` first (keep editable headlines out of pixels), upload product photo(s) and Hero under **unique filenames** (`/mcp/upload`), and place via `design_slot_place`.
   - Lock **Subject / Lighting / Palette (`S/L/P`)** chips via `design_studio_update(artworkId, references: [{ id, role: "subject"|"lighting"|"palette", label, mediaPath?, swatchHex?, active: true }, ...])`.
4. **Post-Approval Phase 2 — Per-Slot Fill & Host-Unavailable Fallback**:
   - Call `design_image_brief(artworkId, hostImageTool, slotId, prompt)` (or `mode: "empty"` + `slotPrompts`) for prompt, ratio, and `S/L/P` previews (`referencePreviewsInOrder`), generate in the host app, upload with a **unique filename**, and place sequentially via `design_slot_place` (chaining `revisionId` → `expectedRevisionId`, passing `briefRunId`).
   - **Host-unavailable fallback**: If the host image tool is unavailable, denied, or out of quota, keep the layout editable and continue with user-supplied images uploaded under **unique filenames** via `design_patch`:
     - *Empty wireframe slot*: inspect `design_get(artworkId)`, `remove` only existing canonical helpers (`<slotId>`, `<slotId>_diag_a`, `<slotId>_diag_b`, and default `<slotId>_tag`), and `insert` `{ id: "<slotId>", kind: "image", bounds, src, fit: "cover" }` at its **original stacking position** (`index` or `beforeId` of the layer directly above it, e.g. `beforeId: "aplus_hero_title"` so headlines stay on top).
     - *Already-filled image slot*: `merge` `{ src }` directly on `<slotId>` (preserving `id`, `bounds`, and z-order).
     - Never ask for an API key or suggest buying managed image Credits.
5. **Surgical Revisions & Isolation**:
   - **Copy / title / styling / table / chart edits only**: use `design_patch` (`merge`/`set`) — **never call any image generation tool**.
   - **Single-screen / single-slot redo**: target only that `slotId` via `design_image_brief(artworkId, hostImageTool, slotId, prompt)` → upload under a **new unique filename** → `design_slot_place` (passing `expectedSourceSha256: currentImageSha256`; use `mode: "drift"` only after an intentional S/L/P change). Never overwrite other filled slots, sibling copy, or native `table`/`chart` blocks.
6. **Visual QA & Module ZIP Export**:
   - Run `design_render_preview` (and `region` crops) only when visual QA is genuinely needed. Deliver structured A+ slices via `design_export_modules` (`format: "png"|"jpeg"`, `scale: 1 | 2 | 3`, optional `moduleIds`/`revisionId`/`filename`): single full-canvas render sliced in order into a downloadable ZIP, charging **1** monthly/hourly cloud render total (Free: watermark-free `1×`, Pro: `1×`/`2×`/`3×`), or whole-canvas `design_export`. Upload static images manually in Amazon Seller Central A+ Content Manager; do not claim automatic upload to Amazon Seller Central.

### Quick Multi-Direction Exploration (Initial Scaffolds Only)
- For open-ended briefs, call `design_propose_directions(idempotencyKey, brief)` → `design_compose_or_revise(idempotencyKey, brief, proposalId, chosenDirectionId)` for initial scaffolds only—never to revise existing artworks (use `design_patch`/`design_apply`). Reuse `idempotencyKey` on retry, and after an ambiguous timeout call `design_list_artworks(limit: 5)` first before repeating creation.

## MCP Tool Surface

- **Workspace & Sync**: `design_list_artworks`, `design_create`, `design_get` (`uploadEndpoint`/`uploadToken`, optional `activity`), `design_agent_status`, `design_open_canvas` (`{}` launches/resumes in 1 call), `design_pull_commands`, `design_studio_update`, `design_delete`.
- **Format & Edits**: `design_format`, `design_fonts_list`, `design_validate`, `design_patch` (`merge`/`set`/`insert`/`remove`/`reorder` + CAS auto-rebase + `confirmUploads` + zero-render `layoutWarnings`), `design_apply`, `design_layout_blueprint` (`aplusPlan` / `moduleOrder`), `design_resize`.
- **Assets & Matting**: `POST /mcp/upload` (binary upload + matting/trim + atomic `patchElementId`), `design_assets_stage`, `design_asset_process`, `design_image_brief`, `design_asset_upload_intent`, `design_asset_upload_confirm`, `design_asset_upload_inline`, `design_slot_place`.
- **Layers, Surface & Export**: `design_decompose_scan`, `design_suggest_layers`, `design_composition_refine`, `design_surface_analyze`, `design_surface_bind`, `design_surface_get`, `design_surface_harmonize`, `design_propose_directions`, `design_compose_or_revise`, `design_render_preview`, `design_export`, `design_export_modules`.

## Connection & Plans

- Only reconnect Benty MCP on an actual Benty 401; missing host image tools/quotas are not Benty auth failures. Answering plan or billing questions requires **zero** image tool calls and incurs no provider billing.
- **Included in Benty**: hosted editable canvases (Hosted Bento), cloud asset storage, version management (revision history & restore), unlimited-size cloud rendering previews, and watermark-free exports.
- **Free (`$0`, permanent, no card — live and open)**: 3 active artworks, 40 user-initiated cloud renders/month, `1×` exports only, 250 MiB storage (excluding exports).
- **Pro (`$12 USD / month`, checkout pending payment review)**: 100 active artworks, 1,000 user-initiated cloud renders/month (fair use), `1×`/`2×`/`3×` exports, 5 GiB storage (excluding exports).
- **Render counting & verification**: 1 monthly cloud render = 1 user-initiated preview (`design_render_preview`) or export (`design_export` / `design_export_modules` — 1 render per ZIP, not per module); thumbnails, comparisons, and annotation snapshots do not count. UTC monthly reset; email verification required before previews/exports.
- **AI image generation & editing (Host-Native Only)**: **Not** included in any Benty subscription or plan. Image generation and editing default to the built-in image tool in your signed-in **Codex App** or **Antigravity App** session and are governed by the host app's availability, billing, and quotas. No separate BYOK setup or image API key is required; Benty does **not** sell managed image Credits, does **not** resell third-party LLM/image services, and never auto-switches to a paid API (`generationMode: "byok"` is disabled with `DIRECT_IMAGE_MODEL_DISABLED`).

## Core Rules & Safety

1. **Format & CJK fonts**
   - Call `design_format` only for complex YAML (`chart`/`table`/full docs); use `design_validate` for complex drafts. For Chinese/CJK text, call `design_fonts_list` and declare exact hosted `mediaPath` in `customFonts` (platform fonts do not count against storage quotas).

2. **Right-Side-Panel MCP App First, Browser Fallback**
   - **Native right side panel in Codex App and Antigravity App**: `design_open_canvas` and `design_create` advertise `ui://benty/canvas` (Codex right-panel tab; Antigravity `aux_pane` with `hideFloatingComposer: true`), opening the hosted canvas workbench automatically beside the native chat box.
   - **No duplicate tabs or redundant links**: When Codex App or Antigravity App opens the right side panel natively, do **not** launch a redundant browser tab and do **not** print redundant canvas URL links in chat. Include `Reopen Benty artwork <artworkId>` in replies.
   - **Clean canvas & silent context sync**: The canvas has no built-in floating chat bar or selection toolbar. User layer selections, brush mask saves (**Save region**), and direct edits stream live via SSE and sync silently to the conversation via `ui/update-model-context`. Users write all design instructions directly in Codex App or Antigravity App chat.
   - **Browser fallback (CLI & non-MCP-App hosts only)**: Only in CLI sessions or hosts that do not render MCP App side panels:
     1. Open `embedCanvasUrl` in a built-in side browser (`webview_browser` / `browser_subagent` / `open_browser_url` / `preview_open`, `waitUntil: "domcontentloaded"`, leaving the tab open).
     2. If built-in browser support is absent or fails, validate `canvasUrl` starts with `https://canvas.benty.space/a/art_` (or loopback `http://127.0.0.1:` / `http://localhost:` + `/a/art_`) with no quotes or whitespace, then launch single-quoted via shell (`open '<canvasUrl>'` on macOS, `xdg-open` on Linux, `Start-Process` on Windows).
     3. Only when both browser fallbacks fail or are blocked, provide `[Open Benty Canvas Workbench](<embedCanvasUrl>)` without printing raw `#token=` URLs.
   - **Keep live SSE sync**: Subsequent edits stream live into the open canvas; never open duplicate tabs on edit turns.

3. **Upload local assets & iterate with CAS / safe retries**
   - Local assets ≤ 16 MiB: unique canonical filenames via `POST /mcp/upload`, or `design_assets_stage` / `design_asset_upload_intent` → `PUT` → `design_patch(artworkId, expectedRevisionId, confirmUploads)` / `design_asset_upload_confirm` (or `design_asset_upload_inline` ≤ 2 MiB offline).
   - Prefer `design_patch` (`merge`/`set`/`insert`/`remove`/`reorder`) with `expectedRevisionId`; check zero-render `layoutWarnings` before spending a cloud render. Clear completed commands with `clearAnnotationIds` + `expectedNotesEpoch` from `design_get` on the final mutation.
   - **Safe retries**: Keep the same `idempotencyKey` on retries of idempotent scaffold calls and check `design_list_artworks(limit: 5)` after ambiguous timeouts before repeating creation. Reuse generated local pixels only when target, `currentImageSha256`, active `referenceSig`, and edit intent stay compatible; on `REVISION_CONFLICT`, `NOTES_EPOCH_CONFLICT`, `REFERENCE_CONFLICT`, or `ASSET_CONFLICT`, call `design_get` (or refresh `design_image_brief`) and reconcile human edits rather than overwriting them with stale pixels.

4. **Visual self-check & delivery**
   - **Monthly render budget**: every `design_render_preview`, `design_export`, and `design_export_modules` call consumes 1 monthly cloud render (Free: 40/month, Pro: 1,000/month). Do **not** call `design_render_preview` unconditionally before every `design_export` / `design_export_modules`.
   - Call `design_render_preview` (and `region` crops) only when visual QA is genuinely needed (e.g., dense typography, tables, Amazon A+ modules, or explicit preview requests); skip a redundant preview before a straightforward export (such as a layout-first scaffold or already-verified canvas).
   - Call `design_export` (whole canvas) or `design_export_modules` (A+ module ZIP) with `png`/`jpeg`, `scale: 1 | 2 | 3` (Free: `1×`, Pro: `1×`/`2×`/`3×`).
   - For **Save via Agent**, download in the foreground with a timeout without overwriting existing files, verify format and dimensions, and keep signed URLs out of chat. If the host declines or pauses for confirmation on an embedded download request or saving fails, tell the user concisely to confirm in chat or use **Export → Create download link** (then **Copy link**) without printing signed URLs.
