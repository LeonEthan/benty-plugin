---
name: benty
description: "Design Amazon A+ Content (Standard 970px, Premium 1464px/600px, Amazon Brand Story, multi-module 布局方案), posters, key visuals (海报/主视觉), and canvas/image edits—even when Benty or a canvas is not named. Skip coding or standalone text-only copywriting. Use the Codex or Antigravity built-in image tool by default."
---

# Benty Studio

Top-down A+ (B1) generates one artwork and splits on demand; bottom-up A+ (B2) and posters stay editable via MCP.

## Fast-Path Execution

- **Upload (`/mcp/upload`)**: `design_create`/`design_get` give private `uploadEndpoint`/`uploadToken` (never echo). Unique `filename`: `^[A-Za-z0-9][A-Za-z0-9._-]{0,109}$` (no `..`/`platform-font-`; identical retries only; characters outside `[A-Za-z0-9._-]` become `_` and overwrite). `curl -sSf -X POST -H "Authorization: Bearer $UPLOAD_TOKEN" -F "file=@/abs/p.png" "$UPLOAD_ENDPOINT?filename=layer_v1.png&trim=1"` (`& wait` parallel).
  - **RGBA**: Codex `transparent_background: true`; Antigravity `alpha=0`. Check `hasAlpha`/`trimmedBounds`; else `design_asset_process(artworkId, sourceAssetPath, filename, matting: { mode: "auto_border" | "chroma_green" })` or `&matting=chroma_green&despill=1&trim=1`.
  - **1-call edit**: `&patchElementId=<id>&expectedRevisionId=<rev>` (`&patchBoundsFromTrim=1`, `&clearAnnotationIds=<id>&expectedNotesEpoch=<n>`).
- **Skip redundant**: `design_format` on simple edits, `design_decompose_scan(artworkId, includeImage: true)` when attached, `design_image_brief` on standalone edits. Lock: `design_get(artworkId, activity)`/`design_agent_status`.

## Image Generation & Editing (Host-Native Only)

1. Discover session tools first (Codex `image_gen`, Antigravity `image-generator`/`generate_image`); never probe. Layout/copy/table/plan = **0** gens.
2. Blueprint slots (`slotId`/`mode: "empty"|"drift"`) or refs: `design_image_brief` (`artworkId`, `hostImageTool`: `image_gen`|`image-generator`|`generate_image`|`other`|`unavailable`); `generated: false` = unfinished. Legacy slot wrappers (`design_slot_generate`, `design_slots_sync` → place via `design_slot_place`) or standalone wrappers (`design_asset_generate`, `design_asset_edit` → place via `design_patch`, never `design_slot_place`) only when advertised with `generationMode: "host_native"`; `byok` disabled (`DIRECT_IMAGE_MODEL_DISABLED`).
3. Distilled prompt, ratio, authorized refs (RGBA; posters keep image-text). Slot edit: `currentImagePath`; brush (`design_pull_commands`): base+markup PNG (`ImagePaths` ≤3 Antigravity; `referenced_image_paths` ≤5 Codex).
4. Upload (≤16 MiB, unique `filename`): `POST /mcp/upload`; else `design_assets_stage`/`design_asset_upload_intent` → `PUT` → `design_patch(artworkId, expectedRevisionId, confirmUploads)`/`design_asset_upload_confirm(uploadId, matting?)`; offline `design_asset_upload_inline` (≤2 MiB).
5. `design_slot_place` (`assetPath`, `expectedAssetSha256`, `expectedSourceSha256` set to the brief's `currentImageSha256` when present, `artworkId`, `slotId`, `prompt`=`basePrompt`, `expectedReferenceSig`=`referenceSig`, `expectedRevisionId`). On `REVISION_CONFLICT`/`REFERENCE_CONFLICT`/`ASSET_CONFLICT`, re-read and reuse the existing output only if target slot, `currentImageSha256`, active `referenceSig`, and intended edit remain compatible; else reconcile/regen.
6. No host tool/quota: keep layout, offer user images. Never ask for keys/BYOK/Credits/paid APIs.

## Zero-Friction Launch & Resume

- **Entry Routing (verify returned `artworkId`+`title` match intent before claiming success)**:
  1. *Attached finished image (A+/poster), bare/minimal prompt*: never `design_open_canvas({})`; `design_create` at `[w,h]`, upload, `design_patch` inserting image at `[0,0,w,h]`, then open new `artworkId`.
  2. *Cutout/loose photos, unclear intent*: `0 GEN`; never open old art; ask 1 question (new vs edit).
  3. *"Use B as ref to edit A"*: lock `artworkId_A`, attach B as ref (multiple A → ask 1 question, `0 GEN`).
  4. *Direct Launch (NO image attached)*: `design_open_canvas({})` in 1 single tool call (latest or blank `#FFFFFF` `1080×1440`, quota fallback server-side; never stop at a text-only menu). Only `design_open_canvas` opens `ui://benty/canvas`.
  5. *Upload/3-artwork limit error*: report exact error + retry/manage; never fall back to old art.
- **Route by Request Intent (Never by Attachment Type)** (`Amazon A+`, `design_aplus_route`):
  - *Default A+* → **B1**: skip wireframe; `visualStudy: "v1"` (if advertised), 1 seamless master, Split on demand.
  - *No-gen/layout-only/approval-gate/layout-first/borrow/negated/conflict* (`"不生图"`, `"只做线框"`, `"先排版"`, `"先看结构"`, `"layout first"`, `"generate only after approval"`) → **B2**: `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, title, headline, subtitle)` (`0 GEN`, `970×600`/`970×300`). Do **not** call any image generation tool before the user confirms the layout.
  - **Poster / blank**: `design_create(scenario: "poster", layoutFirst: false, width: 1080, height: 1440, backgroundColor: "#FFFFFF")` (or explicit size/`sizeSpecifiedByAgent: true`; `layoutFirst: true` for wireframes).
- **Resume / Resize**: `design_list_artworks(limit: 5)` → `design_open_canvas({ artworkId })` (`design_get(artworkId, summaryOnly: true)` for metadata/summary, or `design_get(artworkId)` / `elementIds` when YAML is needed). Hub: `https://api.benty.space/studio` (`?new=1`). Resize: `design_resize` (`width`, `height`, `mode: "smart"|"center"`, or `presetId`).

## Universal Design Judgment (Playbooks A & B)

Plan first, prompt last (never forward raw notes). Separate content from layout (drop filler), tag **design ref / subject / brand / copy** roles, abstract ref language (no forced style when no ref), derive framing & graphic-text synergy from viewing context (no cloned poses/conveyor-belt monotony/tics/mashups/wall text), and distill to 7 elements. Full rubric: `## Universal Visual Judgment & Distilled Prompts` (`references/aplus-golden-patterns.md`).

## Two Core Playbooks on One Workbench

### Playbook A — Poster & Key Visual (`3:4`, `1:1`, `9:16`)
1. **Optional Layout-First (`0 GEN`)**: `design_create(scenario: "poster", layoutFirst: true, aspectRatio: "3:4"|"1:1"|"9:16", title, headline, subtitle)` or `design_layout_blueprint`.
2. **Generate/edit visuals** with distilled 7-element prompts; unique filenames (keep undo media). Avoid forcing one default grid/formula across tasks.
3. **Layer Decomposition**: `design_decompose_scan(artworkId, includeImage: true)` (if unattached) + `design_suggest_layers` (direct extraction disabled). Upload clean plate + RGBA foregrounds `/mcp/upload?trim=1`, commit in one `design_patch`.
4. **Surface & Relighting**: `design_surface_analyze(artworkId, surfaceElementId, perceptionMode: "heuristic")` → `design_surface_bind(artworkId, surfaceElementId, decalElementId)` → `design_surface_harmonize(artworkId, surfaceElementId, mode: "photometric")`; `design_composition_refine(artworkId, mode: "photometric")`.

### Playbook B — Amazon A+ 970px E-Commerce Landing Page
- **Reads (`<= 6 KiB`)**: `## Quick Decision Flow & 14-Exemplar Index` (`references/aplus-golden-patterns.md`) + stage heading in `references/aplus-dual-playbooks.md`; Quick Index fallback if studies absent or `visual_degraded`.
- **Autonomous Art-Director Flow**:
  1. **Fact audit & language**: Separate visible/verified/unknown facts. **Lock product identity, never lock camera angle**; preserve verified quantities, units, model IDs, proper names. Reply in chat language; default **on-canvas A+ copy to idiomatic English** (US/global), even for Chinese prompts/notes/refs, switching only when another marketplace or copy language is explicitly requested.
  2. **Study (14 in-sample cases)**: `design_aplus_route` (`visualStudy: "v1"` if advertised): **Priority Group A `S1–S4`** (`overview-s.jpg`) anchor seamless canvas; **Priority Group B `1–10`** (`overview-b.jpg`) proof ideas only (strip box shells, float borderlessly). Call `design_aplus_study` (when advertised, 1–3 details, ≥1 `S1–S4` for B1; abstract traits, never copy beat order). **Never** pass study images to `image_gen`/`image-generator`/`generate_image` (authorized product photos or own crops only).
  3. **2 routes (0 GEN) & 25% check**: Compare 2 distinct proof paths decoupled from `5 × 970×600` cuts. Reject 3 consecutive equivalent image+text splits, 3+ L/R zig-zags (side/angle flips repeat), or 3+ centered stacks; reject physical proofs as line icons or bare wall text, crowding, or hard horizontal photo-box slabs (`ΔE` spikes). Alternate asymmetric bleeding macros/collages/brackets with centered borderless 2–3-col photo rows or hairline strips (verified specs), jumping scale (full↔macro↔lifestyle). Trim copy, shrink scale, open whitespace.
- **Full-Bleed Editorial Visual Standard & Presets**: Generous negative space on a continuous atmospheric ground (no card walls/hard dividers; heroes unobstructed). Light-to-medium headlines (photography leads); prove visible behaviors, liquids, textures, and structure with macro/circular photos or cutaways, never line icons (save icons for abstract facts like warranty, voltage, BPA-free, or closers); curate instead of dumping specs. sRGB PNG/JPEG, ≥72 DPI, `< 2 MB`/slice; sub-images freely pick any fitting ratio `9:16`–`16:9`. Mix `feature_mosaic`, `feature_triptych`, `scene_grid_2x2`, medallions, diagrams. Use product photos, verified facts/specs, audience, and selling points; **never fabricate unknown product specs**; omit ungrounded tables and charts.
  - **Length**: 3+ distinct selling points, prefer `970×2700`–`3000` (`aplus_std_5mod_mixed`/`aplus_std_5mod`); reserve `970×1800` (`aplus_std_3mod`) for minimal items. **Standard (`970px`, ≤5)**: `970×600` `standard_image_header_with_text` (`aplus_hero`), `970×300` `standard_image_text_overlay` (`aplus_module`). **Premium (`1464px`, ≤7)**: `1464×600`/`3000`/`4200` (`aplus_premium*`), Mobile `600×450`/`2250`/`3150` (B2: `presetId`, no `aplusPlan`). **Brand Story**: `1464×625`/`463×625`.

#### Playbook B1 — Top-Down (Visual-First → Active Review → On-Demand Layer Decomposition)
1. **One-Shot Master**: **6 Seamless Continuity Techniques** (`S1–S4`: unified ground, mist, edge props, flow guides, borderless proof, calm stitching corridors & cut-safe copy). Lock **Style & Typography Bible**, exact copy in the selected listing language, and **Pre-Gen Prompt Audit** (rhythm/symmetry breaks, scale jumps, photo proof over icons, scene/angle diversity, physical/state proof, airiness, unobstructed hero, cut-safe copy, calm corridors; distill first). Generate **ONE complete finished full-length A+ artwork** in a single image call (no upfront splits). Past cap (`9:16`, `>3:1`), use a **borderless pillarboxed Master Sheet** w/ solid margins, trim, scale proportionally; Mobile `600×2250`/`3150`: 2–3 Corridor-Anchored strips (`2:3`/`9:16`). On `429`/`503`, retry ≤**2×** w/ backoff; never PIL recrop.
2. **Proactive Visual Self-Review & Refinement**: Check technical floor (`includeSeamAudit: true` when advertised + cuts/typos/identity) & 25% rhythm/zig-zags/centered stacks/scale/icons/seams/crowding/cloned poses/wall text (`view_image`/`design_inspect_canvas`). Keep **ONE unified artwork layer** w/ image-text intact. Revise holistically (draft+photo)—never paste an isolated `970×600` rectangular tile; ≤1 holistic redo, report gaps; **Corridor-Anchored Stage 3** strictly for `< 85%` target-width upscaling across matching calm ground.
3. **Deliver & On-Demand Split**: `design_create(title, presetId: "aplus_std_5mod"|...)`, upload `/mcp/upload`, 1 `design_patch`, `design_inspect_canvas` (no unsolicited ZIP), `design_open_canvas({ artworkId })` once (multi-deliverable: open A+ `artworkId`).
   - **Split**: One path (no equal-height/Instant Split; ZIP=Export). First entry/`analyzeOnly` → `design_decompose_scan`/`design_suggest_layers` (0 edits, non-uniform bbox, no text-only). Confirmed (`mode:"decompose"`): crop+plate+RGBA+text+`root.customFonts`, 1 `design_patch` (`completeSplit`; fg-only omits `plateId`; `__composite__`: `clearAnnotationIds`). `design_aplus_ingest_master` pre-split.
   - **Fallbacks**: No host gen → user images; `APLUS_MASTER_ASPECT_INFEASIBLE`/`APLUS_DECOMPOSITION_INCOMPLETE` → keep master, offer B2.

#### Playbook B2 — Bottom-Up (Layout-First `0 GEN` → Layout-Guided Fill)
1. **Layout (`0 GEN`) & Gate**: `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, title, headline, subtitle)` or `design_layout_blueprint(artworkId, scenario: "aplus", aplusPlan, ...)`, then `design_open_canvas({ artworkId })` once. Reorder: `design_layout_blueprint(artworkId, expectedRevisionId, scenario: "aplus", moduleOrder)`. Edit via `design_patch` (`reorder` only changes z-stacking and requires all element IDs; legacy: reflow `bounds` `y` and shrink `design_patch` `root.size`). **Never call any host image generation tool before the user confirms the layout.** Stop on no-gen/layout-only.
2. **Post-Approval Fill**: `design_aplus_layout_guide(artworkId)` (0 renders); pass `mossLayout.layout` (`label="text"` non-renderable safe zones, no wireframe image). Establish `slot_hero` first, upload, `design_slot_place`, lock S/L/P via `design_studio_update(artworkId, references: [{ id, role: "subject"|"lighting"|"palette", label, mediaPath?, swatchHex?, active: true }, ...])`. Others: `design_image_brief(artworkId, hostImageTool, slotId, prompt)` → upload → `design_slot_place` (`briefRunId`; `design_patch` for `layout-*`).
   - **Host-unavailable fallback**: User images via `design_patch`. Empty slot: `remove` helpers (`<slotId>`, `_diag_a/_b`, default `_tag`; preserve customized elements), `insert` `{ id: "<slotId>", kind: "image", bounds, src, fit: "cover" }` at **original stacking position** (`beforeId` = that module's scrim/headline ID, e.g. `aplus_mod_hero_scrim`/`aplus_mod_hero_title` on `aplusPlan`, or `aplus_hero_title` on legacy drafts). Already-filled image slot: `merge` `{ src }`.

#### Shared Revisions, QA & Module ZIP Export (B1 & B2)
- **Copy / title / styling / table / chart edits only**: use `design_patch` (`merge`/`set`) — **never call any image generation tool** (baked B1 image-text uses holistic refinement or split).
- **Single-screen / single-slot redo (modular / B2 slots)**: `design_image_brief(artworkId, hostImageTool, slotId, prompt)` → upload → `design_slot_place` (`expectedSourceSha256: currentImageSha256`), or `design_patch` `merge` `{ src }`. Never overwrite other filled slots, sibling copy, or native `table`/`chart` blocks.
- **QA & Export**: `design_inspect_canvas` (0 renders; ≤8 views; `includeSeamAudit: true`); reserve `design_render_preview` for user-requested previews. Export via `design_export_modules` when advertised (if `design_export_modules` is not advertised, fall back to `design_export`), never both, charging **1** monthly/hourly cloud render total (Free `1×`, Pro `1×`/`2×`/`3×`). Upload static images manually in Amazon Seller Central A+ Content Manager; do not claim automatic upload to Amazon Seller Central.

### Quick Multi-Direction Exploration (Initial Only)
- `design_propose_directions(idempotencyKey, brief)` → `design_compose_or_revise(idempotencyKey, brief, proposalId, chosenDirectionId)` (reuse `idempotencyKey`, check `design_list_artworks(limit: 5)` after ambiguous timeouts before repeating creation).

## MCP Tool Surface

- **Core**: `design_list_artworks`, `design_create`, `design_get`, `design_agent_status`, `design_open_canvas`, `design_pull_commands`, `design_studio_update`, `design_delete`, `design_format`, `design_fonts_list`, `design_validate`, `design_patch`, `design_apply`, `design_resize`.
- **A+ & Assets**: `design_layout_blueprint`, `design_aplus_route`, `design_aplus_study`, `design_aplus_layout_guide`, `design_aplus_ingest_master`, `POST /mcp/upload`, `design_assets_stage`, `design_asset_process`, `design_image_brief`, `design_asset_upload_intent`, `design_asset_upload_confirm`, `design_asset_upload_inline`, `design_slot_place`.
- **Layers/Export**: `design_decompose_scan`, `design_suggest_layers`, `design_composition_refine`, `design_surface_analyze`, `design_surface_bind`, `design_surface_get`, `design_surface_harmonize`, `design_propose_directions`, `design_compose_or_revise`, `design_inspect_canvas`, `design_render_preview`, `design_export`, `design_export_modules`.

## Connection & Plans

- Reconnect Benty MCP only on a 401; missing host image tools/quotas are not auth failures. Answering plan or billing questions requires **zero** image tool calls with no provider billing.
- **Included in Benty**: editable canvases, cloud storage, version management, unlimited-size previews, watermark-free exports.
- **Free (`$0`, permanent, no card — live and open)**: 120 billable MCP work calls/month, 3 active artworks, 40 user-initiated cloud renders/month, `1×` exports only, 250 MiB storage (excluding exports).
- **Pro (Coming Soon)**: paid checkout is closed; pricing, quotas, and paid billing terms will be published before launch.
- **Render counting**: 1 render = 1 user-initiated `design_render_preview`/`design_export`/`design_export_modules` (1/ZIP); thumbnails/comparisons/studies/seam audits/annotations = 0. UTC monthly reset; verify email first.
- **AI image generation & editing (Host-Native Only)**: **Not** included in any Benty subscription or plan. Built-in image tool in **Codex App** or **Antigravity App**, governed by the host app's availability, billing, and quotas. No separate BYOK setup or image API key is required; Benty does **not** sell managed image Credits, no LLM/image resale, and never auto-switches to a paid API (`generationMode: "byok"` disabled: `DIRECT_IMAGE_MODEL_DISABLED`).

## Core Rules & Safety

1. **Format & CJK**: `design_format`/`design_validate` on complex drafts only; CJK via `design_fonts_list` + `mediaPath` in `customFonts` (platform fonts storage-free).
2. **Native Side Panel Only (No Shell Chrome or Proxy Bypass)**:
   - In Codex/Antigravity App, **only `design_open_canvas`** opens `ui://benty/canvas` (`design_open_canvas({ artworkId })`, `aux_pane`, `hideFloatingComposer: true`; `design_create` silent; **multi-deliverable A+ tasks: always open the editable A+ `artworkId`**, list others). **NEVER** run `open`/`xdg-open`/`Start-Process`, Python `open`, CLI proxy, or detached `codex app-server`; if `design_*` absent, reply in 1 line to start a new thread or reload/restart the App. No extra tabs, duplicate zero-arg opens, edit reopens, or URLs (`Reopen Benty artwork <artworkId>`). Sync via SSE + `ui/update-model-context`.
   - **CLI-only fallback** (terminal CLI, or explicit request after confirmed panel failure): (1) `embedCanvasUrl` (`domcontentloaded`). (2) Else validated `canvasUrl` (`https://canvas.benty.space/a/art_` or `http://127.0.0.1:`/`http://localhost:` + `/a/art_`, no quotes/whitespace) via `open '<canvasUrl>'`/`xdg-open`/`Start-Process`. (3) Else `[Open Benty Canvas Workbench](<embedCanvasUrl>)`, no `#token=`.
3. **Upload local assets & CAS**: `design_patch` (`expectedRevisionId`); check `layoutWarnings`; clear non-Split notes & `__composite__` Split via `clearAnnotationIds`+`expectedNotesEpoch` (`completeSplit` for single-target). Reuse `idempotencyKey`; check `design_list_artworks(limit: 5)` after timeouts. Reconcile `REVISION_CONFLICT`/`NOTES_EPOCH_CONFLICT`/`REFERENCE_CONFLICT`/`ASSET_CONFLICT` via `design_get`/`design_image_brief`; never overwrite human edits.
4. **Visual self-check & delivery**: `design_inspect_canvas` (0 renders; `includeSeamAudit: true` when advertised). Every `design_render_preview`/`design_export`/`design_export_modules` uses 1 monthly cloud render (Free: 40/month; Pro: Coming Soon). Do **not** call `design_render_preview` unconditionally before every `design_export`; only when the user requests a preview (skip routine QA/layout-first scaffold). **Save via Agent**: download w/ timeout, never overwrite, verify format/size; if host declines or pauses for confirmation, confirm in chat or **Export → Create download link** (**Copy link**) without printing signed URLs.
