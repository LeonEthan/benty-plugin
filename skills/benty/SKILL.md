---
name: benty
description: "Use Benty for editable posters, key visuals, Amazon A+ pages, canvas commands and image edits. Discover and use the current Codex or Antigravity session’s built-in image tool by default."
---

# Benty Studio

Keep type, images, charts and tables individually editable. Use Benty MCP for the canvas, asset storage, previews and export. Keep the existing Benty connection.

## Image generation and editing in the current app

1. For a request that needs pixels, inspect the tools actually available in this session first. Look for Codex `image_gen` (including the namespaced image generation tool or equivalent built-in image skill), Antigravity’s built-in `image-generator` agent or `generate_image` tool, or the host's equivalent built-in tool. Use its signed-in session and available allowance. Never infer access from a client name or a saved key. Do not spend a generation to probe access. Layout-only requests require no image calls.
2. Prefer the read-only `design_image_brief` when available, especially in Codex. Pass `artworkId` and the discovered `hostImageTool` (`image_gen`, `image-generator`, `generate_image`, `other` or `unavailable`). Use `prompt` for a new image, `prompt` and `sourceAssetPaths` for an edit, `slotId` and `prompt` for a blueprint slot or `mode` with `slotPrompts` for a batch. A brief with `generated: false` is not a finished image. For `check_host_tools`, perform discovery now. For `up_to_date`, stop. Report any failed slots.
   - Compatibility with `design_slot_generate`, `design_slots_sync`, `design_asset_generate` and `design_asset_edit` requires the same server to advertise `design_slot_place` and the requested tool to accept `generationMode: "host_native"`. Older servers may silently bill a stored key. If the capabilities are absent, skip those tools. Use the host directly, then upload and patch, or preserve the layout and explain the limitation.
3. Invoke the discovered built-in tool for each requested image, using the returned prompt, aspect ratio and references. Keep editable copy out of the artwork pixels. `referencePreviewsInOrder` identifies the attached previews. For slot edits, use the slot’s `currentImagePath` as the editing source, distinct from the reference chips. Use the original source file when available for precise edits. For brush commands from `design_pull_commands`, use the selected layer, mask and dialogue together for one edit. Preserve unmarked regions and other layers. If the host cannot use the required input, keep the original intact. Reuse an existing result for the same request when retrying an upload.
4. Upload the actual output file (up to 16 MiB). Compute its exact byte length and SHA-256 hex digest locally. Call `design_asset_upload_intent` with `artworkId`, a unique ASCII `filename` with the correct extension, `byteLength` and `sha256`. PUT the unmodified file to `putUrl` with the returned `headers` and no additional authorization. Confirm via `design_asset_upload_confirm(uploadId)`. Keep signed URLs private. Use `design_asset_upload_inline` only for files up to 2 MiB if PUT is unavailable.
5. For a slot call `design_slot_place` with the confirmed `assetPath`, `expectedAssetSha256` set to the confirmation’s `sha256` (the stored file may have been normalized), `expectedSourceSha256` set to the brief’s `currentImageSha256` when present, `artworkId`, `slotId`, `prompt` set to its `basePrompt`, `expectedReferenceSig` set to its `referenceSig` and `expectedRevisionId` set to the brief revision. For a batch use each placement's new revision for the next. On conflict re-read the artwork and references before retrying. For standalone images use the confirmed media path as the image src in `design_patch`. Verify placement with a rendered preview.
6. If the tool is unavailable, denied or out of quota, explain the limitation, keep the editable layout and offer a supplied image or retry. Never switch providers, trigger separate image sign-in, read credentials, request an API key or use a local sync CLI to get around a missing capability.

Only when the user explicitly chooses an external image API, pass `generationMode: "byok"` and the requested provider. Include a unique `idempotencyKey` for standalone generation or edits. This route uses the configured Benty vault and returns the result directly. Do not also generate in the host.

## Zero-Friction Launch & Resume

- **Open Benty Studio / Open Canvas**: When the user asks to `"Open Benty Studio"` or `"Open canvas"` without a specific brief, call `design_list_artworks(limit: 5)` first:
  - If recent artworks exist, offer to reopen the latest artwork via `design_open_canvas` or start a fresh blank canvas.
  - If no artworks exist (or the user wants a fresh canvas), immediately launch a clean, neutral blank darkroom canvas with `design_create(scenario: "poster", layoutFirst: false, width: 1080, height: 1440, backgroundColor: "#111319")` — **never** invent or inject hardcoded demo copy. When explicit dimensions (`width`/`height`/`aspectRatio`) or `sizeSpecifiedByAgent: true` are passed on `design_create`, the canvas automatically skips the initial size picker modal. After creation call `design_open_canvas` once with the new artworkId.
  - Only pass `layoutFirst: true` (along with real, user-provided `title`, `headline`, and `subtitle`) when the user explicitly asks for a Layout-First wireframe blueprint.
- **Resume Direct Studio Canvases**: Users can jump straight into a canvas at `https://api.benty.space/studio` (and use `?new=1` for a fresh blank canvas). When the user asks to continue a recent artwork without an `artworkId`, call `design_list_artworks(limit: 5)` first and then `design_open_canvas` on the matching canvas.
- **Smart Canvas Resize**: Call `design_resize` (`width`, `height`, `mode: "smart" | "center"`) whenever the user wants to switch between Poster (`1080×1440`, `1080×1080`, `1080×1920`, `1920×1080`, `1240×1754`) and Amazon A+ (`970×2680`, `970×600`, `970×300`, `1464×600`) or custom sizes; `mode: "smart"` cover-fills backgrounds, preserves image aspect ratios, and scales/clamps typography cleanly as an undoable revision.

## Two Core Playbooks on One Workbench

### Playbook A — Poster & Key Visual (`3:4`, `1:1`, `9:16`)
1. **Optional Layout-First (`0 GEN`)**: Only when the user explicitly wants a wireframe blueprint before generating pixels, call `design_create` with `scenario: "poster"`, `layoutFirst: true`, `aspectRatio: "3:4" | "1:1" | "9:16"`, and real user-provided `title` / `headline` / `subtitle` (or `design_layout_blueprint` on an existing artwork). Zero image generation calls are spent.
2. **Generate visuals** using the built-in workflow above. Put new images in their own layers and keep previous media available for undo.
3. **Pre-Scan & Layer Decomposition**: For analysis-only requests, inspect `design_decompose_scan(includeImage: true)` and pass real objects and normalized boxes with that revision to `design_suggest_layers`, then stop. True RGBA extraction requires a separate configured Gemini provider. Never use that paid operation implicitly for ordinary generation or editing. Only with explicit consent to use the external Gemini provider for a split, pass `mode: "gemini"` and the provided `commandId` to `design_layer_decompose` to settle that exact request, including on failure. Call `design_decompose_scan` first to preview splittable semantic candidates and hotspots (either on the whole canvas or on an already-decomposed child sub-layer), then call `design_layer_decompose` (with `selectedLabels`, `decomposeAll`, `intentPrompt`, and `allowSecondary: true` when splitting a decomposed child layer) to separate an editable RGBA foreground subject + clean inpainted background plate (primary engine: BYOK Gemini Nano Banana 3) while keeping editable `molly-canvas/1` typography on top.
4. **Surface conforming**. To fit graphics or type to a curved object, call `design_surface_analyze` with `perceptionMode: "heuristic"`, then `design_surface_bind`. For optional local blending call `design_surface_harmonize` with `mode: "photometric"`. Inspect the result with `design_surface_get`.
5. **Relighting**. After moving a separated foreground, use `design_composition_refine` with `mode: "photometric"` for local contact shadows. Keep the underlying layers editable. Always pass these local modes explicitly, including on older servers. Only select `"gemini"` with explicit consent for that paid external operation.

### Playbook B — Amazon A+ 970px E-Commerce Landing Page
1. **Layout-First 5-Module Blueprint (`0 GEN`)**: Call `design_create` with `scenario: "aplus"`, `layoutFirst: true` (and user-provided `title` / `headline` / `subtitle`) or `design_layout_blueprint` with `scenario: "aplus"`. This scaffolds a 970px multi-module page with 4 independent image slots (`slot_hero`, `slot_feature_1`, `slot_feature_2`, `slot_lifestyle`) plus native editable `molly-canvas/1` **`chart`** (`slot_chart`) and **`table`** (`slot_table`) modules with zero image generation calls.
2. **Per-Slot Generation with `S/L/P` Reference Locks**: Use `design_image_brief` on a specific `slotId` to iterate that single block independently without regenerating the rest of the page. Active Subject / Lighting / Palette reference chips are injected automatically and recorded as reference lineage.
3. **Batch Fill or Drift-Only Sync**: Use `design_image_brief` with `mode: "empty"` to fill empty image slots, or `mode: "drift"` after updating a reference chip so only drifted image slots regenerate while native `chart` and `table` blocks stay untouched.

### Quick Multi-Direction Exploration (Initial Scaffolds Only)
- For open-ended briefs where the user wants curated art directions first, call `design_propose_directions` with a unique `idempotencyKey`, then `design_compose_or_revise` with `proposalId` and `chosenDirectionId` to scaffold an **initial** starter layout.
- Keep `design_compose_or_revise` strictly scoped to initial starter scaffolds — **never** use it to revise existing artworks; use `design_patch` or `design_apply` instead.

## MCP Tool Surface

- **Workspace & Canvas**: `design_list_artworks`, `design_create` (supports `sizeSpecifiedByAgent` to skip initial size prompt), `design_get`, `design_open_canvas`, `design_pull_commands` (read structured canvas dialogue commands submitted from the bottom Agent bar across Layout, Brush mask+dialogue, Decompose, and Resize modes), `design_studio_update` (update workbench studio state such as view mode, grid visibility, or S/L/P references), `design_delete` (delete an artwork when explicitly requested).
- **Format, Fonts & Validation**: `design_format` (or resource `molly://format/molly-canvas-1`), `design_fonts_list`, `design_validate` (validate draft `molly-canvas/1` YAML without committing or rendering).
- **Surgical & Full Edits**: `design_patch` (preferred deterministic `set`/`insert`/`remove`/`reorder` + root updates with CAS), `design_apply` (full YAML replacement with CAS), `design_layout_blueprint` (apply Poster or Amazon A+ 970px `0 GEN` skeleton).
- **Assets & host image generation**: `design_image_brief`, `design_asset_upload_intent`, `design_asset_upload_confirm`, `design_asset_upload_inline` (≤ 2 MiB fallback), `design_asset_generate`, `design_asset_edit`, `design_slot_generate`, `design_slots_sync`, `design_slot_place`.
- **Decomposition, Surface Flow & Relight**: `design_decompose_scan` (pre-scan whole canvas or decomposed child sub-layers), `design_layer_decompose` (supports `selectedLabels`, `decomposeAll`, `intentPrompt`, and `allowSecondary: true`), `design_composition_refine`, `design_surface_analyze`, `design_surface_bind`, `design_surface_get`, `design_surface_harmonize`.
- **Initial Direction Scaffolds**: `design_propose_directions`, `design_compose_or_revise` (initial starter scaffolds only).
- **Visual QA & Export**: `design_render_preview` (full canvas or pixel `region` crop), `design_export` (`png` or `jpeg`, `scale: 1 | 2 | 3`).

## Connection

Benty workspace authentication is independent of the host's image allowance. Only for an actual Benty 401, reconnect Benty MCP through the host's normal sign-in. Missing image tools, image quotas and specialty provider errors are not Benty sign-in failures. Explain unavailable specialty features and keep the design usable.

## Plans & Subscription Scope

When asked what a Benty plan or subscription includes:
- **Included in Benty**: hosted editable canvases (Hosted Bento Canvas), asset storage, cloud rendering previews (with no preview size limit), and watermark-free exports.
- **Free (`$0`, permanent, no payment card needed)**: 3 active artworks, 40 user-initiated cloud renders per month, watermark-free `1×` exports only, previews with no size limit, and 250 MiB storage (excluding export files).
- **Pro (`$12 USD / month`)**: everything in Free, plus `2×` and `3×` watermark-free exports (Pro-only scales; supports `1×`, `2×`, and `3×`), up to 100 active artworks, 1,000 user-initiated cloud renders per month (fair use), and 5 GiB storage (excluding export files).
- **Counting, reset & verification**: one monthly cloud render counts only a user-initiated preview or export of a finished image (canvas thumbnails, version comparisons, and annotation snapshots do not count). Monthly render quotas reset on the UTC calendar month. Signup collects an email address, and email verification is required before user-initiated previews and exports.
- **AI image generation & editing**: not included in a Benty subscription. Image generation and editing use the current host app's built-in image tool or the user's own BYOK image provider, billed directly by that provider. If a capability or quota is unavailable, explain the limit and keep the editable layout usable; never ask the user for an API key or switch providers.

## Core Rules & Safety

1. **Discover format & fonts once per session**
   - Call `design_format` (or read `molly://format/molly-canvas-1`) before hand-authoring YAML, and use `design_validate` to verify complex drafts before committing.
   - For Chinese / CJK copy, call `design_fonts_list` and register a hosted CJK font in `customFonts` using its exact `mediaPath` (platform fonts do not count against artwork asset quotas).

2. **Keep users inside Codex App / Antigravity App**
   - **Built-in side preview panel**: when MCP Apps are unavailable, use `embedCanvasUrl` in a private host panel so the user can drag layers, switch between `Wireframe (0 GEN)` and `Darkroom` views, circle regions (`@RegionN`), and compare revisions beside chat.
   - **SEP-1865 MCP Apps hosts**: call `design_open_canvas` once to show the editor. In multi-step turns that also edit or export, prefer calling `design_open_canvas` as the final Benty tool call (after finishing edits and exports) so hosts that collapse earlier tool cards keep the interactive canvas visible; later edits arrive live in an existing card. Keep a short “Reopen Benty artwork <artworkId>” fallback instruction in the final reply in case the host collapses tool results, and reopen on request.
   - **CLI / terminal fallback**: open `canvasUrl` privately for full-screen editing when requested.

3. **Upload local assets & iterate with CAS safety**
   - Local assets ≤ 16 MiB: use `design_asset_upload_intent` → `PUT` → `design_asset_upload_confirm` (or `design_asset_upload_inline` ≤ 2 MiB in network-restricted sandboxes).
   - For surgical edits, **prefer `design_patch`** (`set`, `insert`, `remove`, `reorder`) with `expectedRevisionId`; reserve `design_apply` for full YAML replacements. For a queued command, clear only its ID with `clearAnnotationIds` + `expectedNotesEpoch` from `design_get` on the final successful `design_slot_place` or `design_patch`. Leave incomplete batches pending.
   - On `REVISION_CONFLICT` or `NOTES_EPOCH_CONFLICT`, call `design_get` first and merge cleanly without overwriting human edits.

4. **Visual self-check & delivery**
   - **Monthly render budget**: every `design_render_preview` and every `design_export` consumes 1 monthly cloud render (Free: 40/month, Pro: 1,000/month). Do **not** call `design_render_preview` unconditionally before every `design_export`.
   - Call `design_render_preview` (and `region` crops if needed) when visual QA is genuinely needed — such as after generating or placing images, checking dense typography, tables, or Amazon A+ modules, or when the user asks for a preview. Skip a redundant preview right before a straightforward `design_export` (such as a layout-first scaffold or an already-verified canvas).
   - Call `design_export` (`png` or `jpeg`, `scale: 1 | 2 | 3`; Free: `1×`, Pro: `1×`/`2×`/`3×`) with the requested revision, format and scale.
   - For **Save via Agent**, download the returned file in the foreground with a timeout. Save under the requested name without overwriting existing files. Verify its format and dimensions before giving its local path. Never report a queued or unfinished download as saved, and keep signed URLs out of chat. If the host declines or pauses for confirmation on an embedded widget download request, tell the user concisely to confirm in chat or use **Export → Create download link** (then **Copy link**) without printing signed URLs. If saving is otherwise unavailable, explain the failure and point to **Export → Create download link → Copy link**. For link delivery, share a temporary link only when requested.
