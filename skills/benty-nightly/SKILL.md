---
name: benty-nightly
description: "[Nightly] Use Benty for editable posters, key visuals, Amazon A+ pages, canvas commands and image edits. Discover and use the current Codex or Antigravity session’s built-in image tool by default."
---

# Benty Studio (Nightly)

> Nightly channel `benty-nightly` (`v0.6.0-nightly.20261220.1550c05`, MCP endpoint `https://api.benty.space/mcp`). Keep stable `benty` disabled in the same host session so duplicate tools and skills are not loaded simultaneously.

Keep type, images, charts and tables individually editable. Use Benty MCP for the canvas, asset storage, previews and export. Keep the existing Benty connection.

## Fast-Path Execution (Minimize Round-Trips)

- **1-call binary upload + trim / smart matting (`/mcp/upload`)**: `design_create` and `design_get` return `uploadEndpoint` and a short-lived `uploadToken` (keep private; never echo tokens in chat). Upload local files in ONE shell call via `curl -sS -f -X POST -H "Authorization: Bearer $UPLOAD_TOKEN" -F "file=@/abs/path.png" "$UPLOAD_ENDPOINT?filename=layer.png&trim=1"` (run multiple layers in parallel with `curl ... & wait`).
  - **Prefer Native Transparent RGBA PNG First (Zero Green Screen!)**: Both hosts natively output true 4-channel RGBA PNGs for isolated subjects, foreground layers, and stickers:
    - **Codex App (`image_gen`)**: set `transparent_background: true`.
    - **Antigravity App (`image-generator` / `generate_image`)**: prompt explicitly for a **true transparent RGBA PNG background (`image/png`, `alpha=0`, no white/green/checkerboard background)**. **Important:** multimodal previews composite transparent PNGs onto white (`#FFFFFF`), so `image-generator` may falsely report *"rendered on a solid white background"* — **never re-generate or write Python matting based on preview appearance**; upload directly with `&trim=1` (or `&matting=auto_border&trim=1`) and inspect the returned `hasAlpha` and `trimmedBounds`!
    - **Automatic opaque fallback (never write Python/PIL/NumPy scripts)**: `&trim=1` preserves pristine native RGBA alpha untouched and tight-crops (`trimmedBounds`); `&matting=auto_border&trim=1` also preserves already-transparent borders untouched while automatically keying opaque solid/chroma backdrops. Only if `hasAlpha: false` (e.g., an opaque-only Enterprise/Workspace account), run `design_asset_process(mode: "auto_border" | "chroma_green")` or generate on chroma-green + `&matting=chroma_green&despill=1&trim=1`.
  - **1-call single-layer edit**: append `&trim=1&patchElementId=<id>&expectedRevisionId=<rev>` (optional `&patchBoundsFromTrim=1`, `&clearAnnotationIds=<id>&expectedNotesEpoch=<n>`) to upload + trim/matte + patch + unlock + animate in one HTTP request. Use `design_asset_process` to re-matte an already-uploaded `media/*` asset.
- **Skip redundant rounds**:
  - Do **not** call `design_format` for simple `kind: "image"` / `kind: "text"` edits — standard image layer shape is `{ id, kind: "image", src: "media/...", bounds: [x, y, w, h], fit: "cover"|"contain"|"fill", zIndex }` (**do not add unsupported fields like `name`**).
  - Do **not** call `design_decompose_scan(includeImage: true)` when the user just attached the image in chat.
  - Do **not** call `design_image_brief` for standalone edits when you already have the local source file; reserve `design_image_brief` for blueprint slots (`slotId` / `mode: "empty"|"drift"`) or server-only reference previews.
  - For multi-layer splits, run all host image generations in parallel, wait until all finish, upload all in ONE parallel `curl` call, and commit ALL layers in ONE `design_patch`.
  - Do **not** spend a separate final turn just calling `update_steps`, and skip `design_render_preview` after simple verified image swaps.
- **Live Canvas Lock & Motion**: before long host image generation/splitting, lock and animate target layers via `design_get(..., activity: { phase: "generating"|"splitting"|"scanning", label, targetElementIds })` or `design_agent_status`. Committing via `design_patch`, `design_apply`, `design_resize`, or `/mcp/upload?patchElementId=...` unlocks automatically and plays the reveal animation.

## Image generation and editing in the current app

1. Inspect the tools available in this session first: Codex `image_gen`, Antigravity’s `image-generator` / `generate_image`, or the host's equivalent built-in tool. Use its signed-in session; never infer access from a client name or spend a generation to probe access. Layout-only edits need no image calls.
2. For blueprint slots (`slotId` or `mode: "empty"|"drift"`) or server-only references, call read-only `design_image_brief` with `artworkId` and discovered `hostImageTool` (`image_gen`, `image-generator`, `generate_image`, `other`, `unavailable`). A brief with `generated: false` is not a finished image. For `check_host_tools`, discover now; for `up_to_date`, stop.
   - Compatibility with `design_slot_generate`, `design_slots_sync`, `design_asset_generate` and `design_asset_edit` requires the server to advertise `design_slot_place` and accept `generationMode: "host_native"`; otherwise skip them and use the host directly.
3. Invoke the built-in tool with the prompt, aspect ratio, and references. Keep editable copy out of pixels. For isolated foregrounds/cutouts, prefer native transparent RGBA PNG (`transparent_background: true` on Codex; explicit transparent RGBA PNG prompt on Antigravity — ignore white-rendered preview warnings and verify via `/mcp/upload` `hasAlpha`). For slot edits, use `currentImagePath` as the source (distinct from reference chips). For brush commands from `design_pull_commands`, pass base layer + transparent markup PNG together (`ImagePaths` on Antigravity [max 3], `referenced_image_paths` on Codex [max 5]) while preserving unmarked areas. Reuse existing outputs on upload retry.
4. Upload outputs (≤ 16 MiB):
   - **Preferred**: `POST` directly to `uploadEndpoint` (`/mcp/upload`) with `Authorization: Bearer <uploadToken>` and `-F "file=@..."` (with `&trim=1` for native transparent PNGs, `&matting=auto_border&trim=1` or `&matting=chroma_green&despill=1&trim=1` for opaque fallback, and optional `&patchElementId=...`).
   - **Batch / presigned fallback**: `design_assets_stage` (1–12 files) or `design_asset_upload_intent` → parallel `PUT` with returned `headers` (no extra auth) → `design_patch(confirmUploads)` or `design_asset_upload_confirm(uploadId, matting?)`. Keep signed URLs private.
   - **Offline fallback**: `design_asset_upload_inline` (≤ 2 MiB, supports `matting`) only when outbound HTTP is unavailable.
5. For slots call `design_slot_place` with `assetPath`, `expectedAssetSha256` (from confirm), `expectedSourceSha256` (when present), `artworkId`, `slotId`, `prompt` (`basePrompt`), `expectedReferenceSig` (`referenceSig`), and latest `expectedRevisionId`. For standalone images use `design_patch` or atomic `/mcp/upload?patchElementId=...`.
6. If the host image tool is unavailable, denied, or out of quota, explain the limitation, keep the editable layout, and offer a supplied image or retry. Never switch providers, read credentials, or ask for an API key. Direct server-side `generationMode: "byok"` is disabled.

## Zero-Friction Launch & Resume

- **Direct Skill Launch / Open Benty Studio / Open Canvas**: Whenever the user invokes this skill directly without a specific design brief (bare plugin/skill chip, `"Open Benty Studio"`, or `"Open canvas"`):
  - **Call zero-arg `design_open_canvas({})` in 1 single tool call.** The server automatically reopens the latest active artwork or creates a fresh blank white canvas (`#FFFFFF`, `1080×1440`) if the workspace is empty, and handles active-artwork quota fallback server-side without an extra error round-trip. Never invent hardcoded demo copy and never stop at a text-only menu.
  - **New blank canvas or new brief**: When the user explicitly asks for a new blank canvas or starts a new design brief, call `design_create(scenario: "poster", layoutFirst: false, width: 1080, height: 1440, backgroundColor: "#FFFFFF")` (or pass explicit dimensions / `sizeSpecifiedByAgent: true` to skip the initial size picker modal). Both `design_open_canvas` and `design_create` advertise `ui://benty/canvas`, so MCP-App-capable hosts open the right side panel directly on tool return.
  - Only pass `layoutFirst: true` (with real user-provided `title`/`headline`/`subtitle`) when explicitly asked for a wireframe blueprint.
- **Resume a Specific Canvas**: Call `design_list_artworks(limit: 5)` if the user asks for an older artwork without an `artworkId`, then call `design_open_canvas({ artworkId })` (or `design_get(artworkId, summaryOnly: true)` when you also need YAML/summary). Studio Hub: `https://api.benty.space/studio` (`?new=1` for a blank canvas).
- **Smart Canvas Resize**: Call `design_resize` (`width`, `height`, `mode: "smart"|"center"`, or `presetId` like `"poster_3_4"` / `"aplus_hero"`) for Poster or Amazon A+ sizes; supports `clearAnnotationIds` + `expectedNotesEpoch` and returns `resizeWarnings`.

## Two Core Playbooks on One Workbench

### Playbook A — Poster & Key Visual (`3:4`, `1:1`, `9:16`)
1. **Optional Layout-First (`0 GEN`)**: Only when explicitly requested, call `design_create(scenario: "poster", layoutFirst: true, aspectRatio: "3:4"|"1:1"|"9:16", title, headline, subtitle)` or `design_layout_blueprint`.
2. **Generate/edit visuals** in the host app; place in dedicated layers keeping previous media for undo.
3. **Pre-Scan & Layer Decomposition**: Use `design_decompose_scan(includeImage: true)` (only if image isn't already in chat) and `design_suggest_layers` to publish semantic candidate boxes to Split mode. Direct server-side Gemini extraction (`mode: "gemini"`) is disabled (`DIRECT_IMAGE_MODEL_DISABLED`). Generate separated layers in the host app in parallel (clean inpainted background + native transparent RGBA PNG foreground layers — using `transparent_background: true` on Codex or explicit transparent RGBA PNG prompt on Antigravity), upload in parallel via `/mcp/upload?trim=1` (or `&matting=auto_border&trim=1` / `&matting=chroma_green&despill=1&trim=1` only if `hasAlpha: false`), and commit in one `design_patch`.
4. **Surface conforming & Relighting**: `design_surface_analyze(perceptionMode: "heuristic")` → `design_surface_bind` → optional `design_surface_harmonize(mode: "photometric")`; `design_composition_refine(mode: "photometric")` for local contact shadows. Direct server-side `"gemini"` mode is disabled.

### Playbook B — Amazon A+ 970px E-Commerce Landing Page
1. **Layout-First 5-Module Blueprint (`0 GEN`)**: `design_create(scenario: "aplus", layoutFirst: true, ...)` or `design_layout_blueprint(scenario: "aplus")` scaffolds 4 image slots (`slot_hero`, `slot_feature_1`, `slot_feature_2`, `slot_lifestyle`) plus native editable `chart` and `table` blocks.
2. **Per-Slot / Batch Sync**: Use `design_image_brief` with `slotId`, `mode: "empty"`, or `mode: "drift"` (`S/L/P` reference chips injected automatically), then `design_slot_place`.

### Quick Multi-Direction Exploration (Initial Scaffolds Only)
- For open-ended briefs, call `design_propose_directions` (`idempotencyKey`) → `design_compose_or_revise` (`proposalId`, `chosenDirectionId`) for initial scaffolds only — never use it to revise existing artworks; use `design_patch` / `design_apply`.

## MCP Tool Surface

- **Workspace & Sync**: `design_list_artworks`, `design_create`, `design_get` (returns `uploadEndpoint`/`uploadToken`, optional `activity`), `design_agent_status`, `design_open_canvas` (`artworkId` optional; `{}` launches or resumes in 1 call), `design_pull_commands`, `design_studio_update`, `design_delete`.
- **Format & Edits**: `design_format`, `design_fonts_list`, `design_validate`, `design_patch` (`merge`/`set`/`insert`/`remove`/`reorder` + non-conflicting merge CAS auto-rebase + `confirmUploads` + zero-render `layoutWarnings`), `design_apply`, `design_layout_blueprint`, `design_resize`.
- **Assets & Matting**: `POST /mcp/upload` (direct binary upload + matting/despill/trim + atomic `patchElementId`), `design_assets_stage`, `design_asset_process`, `design_image_brief`, `design_asset_upload_intent`, `design_asset_upload_confirm`, `design_asset_upload_inline`, `design_slot_place`.
- **Layers, Surface & Export**: `design_decompose_scan`, `design_suggest_layers`, `design_composition_refine`, `design_surface_analyze`, `design_surface_bind`, `design_surface_get`, `design_surface_harmonize`, `design_propose_directions`, `design_compose_or_revise`, `design_render_preview`, `design_export`.

## Connection & Plans

- Only reconnect Benty MCP on an actual Benty 401; missing host image tools/quotas are not Benty auth failures.
- **Included in Benty**: hosted editable canvases, asset storage, unlimited-size previews, watermark-free exports.
- **Free (`$0`, permanent, no card)**: 3 active artworks, 40 user-initiated cloud renders/month, `1×` exports only, 250 MiB storage (excluding exports).
- **Pro (`$12 USD / month`)**: 100 active artworks, 1,000 user-initiated cloud renders/month (fair use), `1×`/`2×`/`3×` exports, 5 GiB storage.
- **Counting & AI image scope**: 1 monthly cloud render = 1 user-initiated preview or export (UTC monthly reset; email verification required before previews/exports). AI image generation/editing runs inside Codex or Antigravity, not Benty.

## Core Rules & Safety

1. **Format & CJK fonts**
   - Call `design_format` only when authoring complex YAML (`chart`/`table`/full docs); use `design_validate` for complex drafts.
   - For Chinese / CJK text, call `design_fonts_list` and declare the exact hosted `mediaPath` in `customFonts` (platform fonts do not count against storage quotas).

2. **Right-Side-Panel MCP App First, Browser Fallback**
   - **Native right side panel in Codex App and Antigravity App**: `design_open_canvas` and `design_create` advertise `ui://benty/canvas` (Codex right-panel tab; Antigravity `aux_pane` with `hideFloatingComposer: true`), opening the hosted canvas workbench automatically beside the native chat box.
   - **No duplicate tabs or redundant links**: When Codex App or Antigravity App opens the right side panel natively, do **not** launch a redundant browser tab and do **not** print redundant canvas URL links in chat. Include `Reopen Benty artwork <artworkId>` in replies.
   - **Clean canvas & silent context sync**: The canvas has no built-in floating chat bar or selection toolbar. User layer selections, brush mask saves (**Save region**), and direct edits stream live via SSE and sync silently to the conversation via `ui/update-model-context`. Users write all design instructions directly in Codex App or Antigravity App chat.
   - **Browser fallback (CLI & non-MCP-App hosts only)**: Only in CLI sessions or hosts that do not render MCP App side panels:
     1. Open `embedCanvasUrl` in a built-in side browser (`webview_browser` / `browser_subagent` / `open_browser_url` / `preview_open`, `waitUntil: "domcontentloaded"`, leaving the tab open).
     2. If built-in browser support is absent or fails, validate `canvasUrl` starts with `https://canvas.benty.space/a/art_` (or loopback `http://127.0.0.1:` / `http://localhost:` + `/a/art_`) with no quotes or whitespace, then launch single-quoted via shell (`open '<canvasUrl>'` on macOS, `xdg-open` on Linux, `Start-Process` on Windows).
     3. Only when both browser fallbacks fail or are blocked, provide `[Open Benty Canvas Workbench](<embedCanvasUrl>)` without printing raw `#token=` URLs.
   - **Keep live SSE sync**: Subsequent edits stream live into the open canvas; never open duplicate tabs on edit turns.

3. **Upload local assets & iterate with CAS safety**
   - Local assets ≤ 16 MiB: prefer single-call `POST /mcp/upload` (`Authorization: Bearer <uploadToken>`, optional `matting` + `patchElementId`), or `design_assets_stage` → parallel `PUT` → `design_patch(confirmUploads)` / `design_asset_upload_confirm` (or `design_asset_upload_inline` ≤ 2 MiB offline).
   - Prefer `design_patch` (`merge`/`set`/`insert`/`remove`/`reorder`) with `expectedRevisionId`; check zero-render `layoutWarnings` before spending a cloud render. Clear completed queued commands with `clearAnnotationIds` + `expectedNotesEpoch` from `design_get` on the final successful mutation. On `REVISION_CONFLICT` or `NOTES_EPOCH_CONFLICT`, call `design_get` and merge cleanly.

4. **Visual self-check & delivery**
   - **Monthly render budget**: every `design_render_preview` and every `design_export` consumes 1 monthly cloud render (Free: 40/month, Pro: 1,000/month). Do **not** call `design_render_preview` unconditionally before every `design_export`.
   - Call `design_render_preview` (and `region` crops) only when visual QA is genuinely needed (e.g., dense typography, tables, Amazon A+ modules, or explicit preview requests). Skip a redundant preview before a straightforward `design_export` (such as a layout-first scaffold or an already-verified canvas).
   - Call `design_export` (`png` or `jpeg`, `scale: 1 | 2 | 3`; Free: `1×`, Pro: `1×`/`2×`/`3×`).
   - For **Save via Agent**, download in the foreground with a timeout without overwriting existing files, verify format and dimensions, and keep signed URLs out of chat. If the host declines or pauses for confirmation on an embedded widget download request, tell the user concisely to confirm in chat or use **Export → Create download link** (then **Copy link**) without printing signed URLs. If saving fails, point to **Export → Create download link → Copy link**.
