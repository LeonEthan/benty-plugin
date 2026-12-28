# Amazon A+ Dual Playbook Execution Guide

Read only the heading matching your current stage alongside `## Quick Decision Flow & 14-Exemplar Index` in `aplus-golden-patterns.md` (target `<= 6 KiB` combined on the happy path).

---

## Intent-First Routing

Call read-only `design_aplus_route(prompt, hasProductPhoto?, hasSellingPoints?, hasReferenceAplusImage?, artworkId?, visualStudy?)` (0 cloud renders; pass `visualStudy: "v1"` only when advertised). Route strictly by user intent, never by attachment type:

| User intent | Route | Gen before confirm | Action |
|---|---|---|---|
| Bare launch / empty | Launch | 0 | `design_open_canvas({})` in 1 call |
| Resume / `artworkId` | Resume | 0 | `design_list_artworks` -> `design_open_canvas({ artworkId })` |
| Poster / Key Visual | Playbook A | Per brief | Existing poster flow |
| No-gen / layout-only / borrow structure / negated Top-down / conflict | **Bottom-Up (B2)** | **0** | Go to `## B2: Bottom-Up Pre-Approval (0 GEN)` |
| Default Amazon A+ or style-matched finished request | **Top-Down (B1)** | Allowed | Go to `## B1: Top-Down Initial Master` |

Explicit constraints (`"不生图"`, `"禁止生图"`, `"先排版"`, `"先看结构"`) always override default B1 polarity and attached product photos.

---

## B1: Top-Down Initial Master

1. **Audit & study**: Facts: visible/verified/unknown. Lock product identity, never camera angle; keep quantities, units, model IDs, proper names. Chat language reply; English A+ copy default (Chinese notes never flip) unless another marketplace/copy language requested. 14 in-sample cases: `S1–S4` (`overview-s.jpg`) seamless ground; `1–10` (`overview-b.jpg`) proof ideas (strip box shells, float borderlessly). `design_aplus_route` (`visualStudy: "v1"` if advertised)+`design_aplus_study` (when advertised, 1–3 details; seamless B1 picks ≥1 `S1–S4`; ≥1 cross-category). Log `relation->adapt/reject`; vary beat order. **Never** pass study images to `image_gen`/`image-generator`/`generate_image` (only user-authorized product photos or own artwork crops).
2. **2 routes & beats (0 GEN)**: `claim->proof->relation->scale->bridge->copy`. 3+ selling points, prefer `970×2700`–`3000` (`aplus_std_5mod_mixed`/`aplus_std_5mod`); reserve `970×1800` (`aplus_std_3mod`) for minimal items. `5 × 970×600` cuts, not slabs. Reject 3+ equivalent splits, 3+ L/R zig-zags (side/angle flips repeat), or 3+ centered stacks; alternate asymmetric bleeding macros/collages/brackets with centered borderless 2–3-col photo rows, exploded diagrams, or hairline strips (verified specs, no stacked side stats). Jump scale (full↔macro↔lifestyle); photo proof over line icons (abstract facts/closers only).
3. **One-shot master**: 6 Seamless Techniques (`S1–S4`). Bible: ground hex/gradient, no seamless section boxes, font pairing, casing, light-to-medium type, ink contrast, `>= 8%` margins, calm corridors + selected listing language copy. Audit: continuity, airiness, symmetry breaks, scale jumps, photo proof, scene/angle/action diversity, Product Prominence Rule on full-product/scene frames. **Generate ONE complete finished full-length A+ artwork** (1 call, clean ground for verified `table`/`chart`). Presets (sRGB, ≥72 DPI, `<2 MB`/slice; sub `9:16`–`16:9`): Std `970×600`/`300` (`3000`/`2700`/`1800`); Prem `1464×600`/`3000`/`4200` (Mob `600×450`/`2250`/`3150`); Brand `1464×625`/`463×625`. Past cap (Antigravity `9:16`, Codex `>3:1`): borderless pillarboxed Master Sheet, high-contrast solid side margins, trim, measure effective W×H, and scale proportionally (never stretch).
4. **Place unified**: `presetId`, `/mcp/upload`, one `design_patch` as **ONE single complete finished artwork layer** (do **not** pre-slice into 5 chunks), `design_inspect_canvas` (no same-turn `design_open_canvas`). **Text layer choice belongs to the user**: keep image-text intact.

---

## B1: Visual Self-Critique, Resolution Refinement & 429 Tolerance

1. **25% text-obscured & 100% detail critique** (`view_image`/`design_inspect_canvas`, 0 renders, ≤6 views; `includeSeamAudit: true` returns `ΔE76` + flat-band height per cut strictly as a **diagnostic**, never an automatic aesthetic rejection):
   - Check 6 defects: (a) cuts (`y=600, 1200...`; mob `450, 900...`) & joins for clipped text/razor cuts, (b) topology (reject 3 consecutive equivalent image+text splits or core purchasing reasons carried only by text unless asked, 3+ L/R zig-zags/3+ centered stacks, flat scale, or physical proofs as line icons), (c) type drift/typos or wrong selected listing language, (d) color/light/identity drift or hard photo-box slabs (`ΔE` spikes on seamless pages), (e) hero occlusion/missing product, (f) warped hands/hardware/leaders or look-alike panels.
   - **Airiness & seam (25%)**: flag zig-zag/centered-stack monotony and crowding, weak scale, physical-proof icons, photo-box slabs; trim copy, shrink scale, open whitespace.
2. **Holistic refinement & Stage 3**:
   - Whole redo **≤1×** (global collapse/identity break); local flaws **≤2×/zone** (never rectangular tile replacement; B1 Std `≤8`).
   - **Holistic Refinement (seamless)**: revise the **unified master holistically** (draft + product photo, continuous ground)—**never** generate an isolated `970×600` rectangular tile.
   - **Corridor-Anchored Stage 3** (strictly `< 880 px` low-width upscaling recovery across matching calm ground): overlapping calm-corridor bands (log join `y`), `ref_band_i` + high-res product photo + ground + copy: *"Preserve the Master's typography design and placement. Re-render every label from the exact supplied copy. Never transcribe or reproduce malformed glyphs from the crop. Verify wording, numbers, and units at full resolution."* Scale proportionally; **smoothstep-feather** (`~40–60px`).
   - **Modular variant** (if asked): match aspect or crop-safe margins `(1 - R_src / R_dst) / 2` vertically when `R_src < R_dst` (horizontal: `(1 - R_dst / R_src) / 2`).
   - **Dense/CJK fallback**: after 1–2 **failed** retries, swap only that block to clean ground + native text (`design_fonts_list`; no duplicate text).
   - **Single-screen redo (modular only)**: Hero first, then product photo(s) + approved Hero + Style & Typography Bible + exact copy.
3. **Bounded `429`/`503` tolerance**: backoff, retry **up to 2 times**. **Never** silently abandon generation or collapse into PIL recropping/tiling. If unavailable, keep canvas, ask for user images (no API keys/paid APIs).

---

## Split: Layer Extraction & Atomic completeSplit

- Keep the finished artwork unified until the user clicks **Split** (`mode: "decompose"`) or asks to edit specific parts.
- **`analyzeOnly: true`** ("Find objects with Agent"): run `design_decompose_scan` / `design_suggest_layers` and return suggestions with **zero** canvas edits.
- **Confirmed raster Split**:
  1. Generate clean opaque background plate + transparent RGBA foreground sub-image(s) in parallel (use unique canonical filenames). Upload the full-size opaque plate **without** matting or trimming (`POST /mcp/upload?filename=plate_v1.png`); apply `matting=auto_border&tolerance=10&trim=1` (or `trim=1` on RGBA outputs) **only** to foreground cutouts. Verify plate dimensions and opacity before committing.
  2. Commit plate replacement + child foreground/text layers + any newly needed hosted `root.customFonts` in **ONE `design_patch`** (do **not** split `root.customFonts` into a separate pre-patch first, because bumping `revisionId` invalidates the queued Split command's `baseRevisionId`).
  3. **Atomic `completeSplit` (when advertised by the server)**: pass `completeSplit: { commandId, targetElementId, plateId, childIds }` together with `expectedRevisionId` (the command's `baseRevisionId` from `design_pull_commands`) and `expectedNotesEpoch`. It is mutually exclusive with `clearAnnotationIds` and atomically verifies the diff, writes the revision, and consumes only that Split command (returning the new `notesEpoch`). On legacy servers lacking `completeSplit`, do **not** attempt `clearAnnotationIds` on a reserved Split command.
  4. Verify one undo restores the intact master and subsequent copy edits cost `0 GEN`.
- **Upfront Pre-Split `design_aplus_ingest_master` Boundary**: Default B1 stays on official `presetId` + `design_patch`. Use `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, ...)` + `design_aplus_ingest_master` only when the user explicitly requests a fully pre-split editable `aplusPlan` canvas upfront (supplying text-free plates, transparent cutouts, and native text layers). If `APLUS_MASTER_ASPECT_INFEASIBLE` or `APLUS_DECOMPOSITION_INCOMPLETE` occurs, preserve the master visual and offer Bottom-Up (B2).

---

## B2: Bottom-Up Pre-Approval (0 GEN)

Viewing static exemplar study images never grants image-generation permission. Make **strictly 0 image generation calls** before user approval.

- **Language & restraint (all B2 routes, with or without a reference A+)**: Reply in chat language, default **on-canvas A+ copy to idiomatic English** (US/global) even for Chinese prompts, notes, or structural references, and switch only when another marketplace or copy language is explicitly requested (preserve verified quantities, units, model IDs, and proper names). Curate concise headlines over spec dumps, and reserve generous negative space with light-to-medium editorial type.

1. **Continuous canvas vs. fixed slicing**: Design variable-height beats freely inside a compliant total height (Standard `<= 970×3000`, Premium `<= 1464×4200`); `design_export_modules` slices fixed heights at export.
2. **Reference fidelity tiers (when borrowing a reference A+)**:
   - Measure the reference screen by screen first: exact module count, height types (`970×600` vs `970×300`), internal layout, `imageSide`, tile count, scrim direction, and text placement.
   - **Tier 1 — Exact Standard-Module Reproduction**: sections match `970×600`/`300` roles (`hero_banner`, `feature_mosaic`, `feature_triptych`, `feature_split`, `feature_dual`, `scene_grid_2x2`, `lifestyle_showcase`, `callout_banner`, `spec_table`, `comparison_chart`).
   - **Tier 2 — Continuous-Canvas Variable-Height Composition**: use `aplusPlan: { arrangement: "custom", modules: [...] }` and native `layout-*` element bounds via `design_patch` for continuous composition. Note `feature_mosaic`/`feature_triptych` cap at 3 tiles and `scene_grid_2x2` caps at 4 tiles; build unusual layouts with native elements.
   - **Tier 3 — Total-Height Adaptation**: disclose exact height/width deltas when a reference exceeds A+ limits.
3. **Without a reference A+**: Follow the Quick Index 14-exemplar study (shared capability detection, retry, and `visual_degraded` recovery; vision-only isolation), picking **≥1 Priority Group A (`S1–S4`)** seamless ground anchor alongside de-boxed **Priority Group B (`1–10`)** proof ideas unless modular bands are requested, plus 2-route comparison, dynamic storyboard, and 25% text-obscured + crowding/seam check.
4. **Build & wait**: Call `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, ...)` (or `design_layout_blueprint`). Reorder via `moduleOrder`. All drags, copy edits, and revisions stay `0 GEN`. Stop here on layout-only/no-gen requests; otherwise wait for explicit user confirmation.

---

## B2: Bottom-Up Post-Approval Fill

1. **Re-read state & export layout guide**: Re-read current revision, then call read-only `design_aplus_layout_guide(artworkId)` (0 cloud renders) **before** generating any image. Prioritize its default `mossLayout` (`mossLayout.layout` pure OpenMOSS MOSS-Image Layout JSON — `summary`, `items`, `bbox_format: "yxyx"`, `bbox_coord_space: "abs_centralized"`, 16-multiple mapped dimensions keeping logical `970px` canvas unchanged, NO 1x wireframe reference image). Treat every `label: "text"` item as a reserved, non-renderable typography safe zone (keep text-free, calm, and high-contrast for live editable text). Follow each slot's `nearestHostRatio`, `coverCropSafeArea.visibleNormBox`, `slotNegativeSpaceHints`, and `placementMethod` (`design_slot_place` vs `design_patch` for `layout-*`).
2. **Hero first & S/L/P lock**: Generate `slot_hero` matching the guide (authorized product photos only; never pass exemplar study images, reuse unrelated-project images, or copy third-party marks), upload unique filename, place via `design_slot_place`, and lock subject/lighting/palette via `design_studio_update`.
3. **Fill confirmed slots**: Call `design_image_brief` -> pass each slot's `mossLayout.layout` pure MOSS-Image Layout JSON (`label: "text"` = non-renderable text-free safe zones, no 1x wireframe image) to the host image tool (text-free photography obeying `slotNegativeSpaceHints`) -> unique filename upload -> `design_slot_place` (`briefRunId`; `design_patch` for `layout-*`). Apply the same `429`/`503` bounded 2-retry rule (no PIL recrop collapse).
4. **Full-page visual QA**: Compare the filled final against the confirmed 0-GEN layout (and the original reference A+ if provided), running the 25% text-obscured + airiness/crowding check (open whitespace, bidirectional rhythm with scale jumps, photo proof over line icons, calm continuous transitions, photography leading restrained type), selected listing language check (English US/global default unless explicitly overridden), identity fidelity, cut-safe copy, and `design_inspect_canvas` (optional `includeSeamAudit: true` diagnostic). Reserve `design_render_preview` for user-requested previews. Support `0 GEN` copy edits, single-slot redo (`expectedSourceSha256`), and single-render `design_export_modules` ZIP export (manual upload in Amazon Seller Central A+ Content Manager).
