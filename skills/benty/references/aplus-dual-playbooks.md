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

1. **Audit & study**: Visible/verified/unknown. Lock product identity, never camera angle; keep quantities, units, model IDs, proper names. Chat language reply; English A+ copy default (Chinese notes never flip) unless another marketplace/copy language requested. 14 in-sample cases: `S1–S4` (`overview-s.jpg`) ground; `1–10` (`overview-b.jpg`) proof (strip box shells, float borderlessly). `design_aplus_route`+`design_aplus_study` (when advertised, 1–3 details; seamless B1 picks ≥1 `S1–S4`; ≥1 cross-category). Log `relation->adapt/reject`. **Never** pass study images to `image_gen`/`image-generator`/`generate_image` (only user-authorized product photos or own artwork crops).
2. **2 routes & beats (0 GEN)**: `claim->proof->relation->scale->bridge->copy` + info-increment check. 3+ selling points, prefer `970×2700`–`3000` (`aplus_std_5mod_mixed`/`aplus_std_5mod`); reserve `970×1800` (`aplus_std_3mod`) for minimal items. `5 × 970×600` cuts, not slabs. Reject 3+ equivalent splits, 3+ L/R zig-zags (side/angle flips repeat), or 3+ centered stacks; alternate asymmetric bleeding macros/collages/brackets with centered borderless 2–3-col photo rows, exploded diagrams, or hairline strips (verified specs, no stacked side stats). Polarity+type from product (dark/serif optional); multi-section: vary beats, avoid twin splits unless scale/structure shifts. Jump scale (full↔macro↔lifestyle); photo proof over line icons (abstract facts/closers only).
3. **One-shot master**: 6 Seamless Techniques (`S1–S4`). Bible: ground hex/gradient, no seamless section boxes, font pairing, casing, light-to-medium type, ink contrast, `>= 8%` margins, calm corridors + selected listing language copy. Audit: continuity, airiness, symmetry breaks, scale jumps, photo proof, scene/angle/action diversity, Product Prominence Rule on full-product/scene frames. Distill 7 elements (roles, goal, locked subject, design language, scene/action/state, text placement, exact copy/facts; `seamAudit` = tech floor). **Generate ONE complete finished full-length A+ artwork**. Std `970`, Prem `1464`, Mob `600`, Brand `1464`/`463` (`<2 MB`/slice). Past cap (`9:16`/`>3:1`): borderless pillarboxed Master Sheet, high-contrast solid side margins, trim, measure effective W×H, and scale proportionally (never stretch); tall Mob `600×2250`/`3150`: 2–3 Corridor-Anchored strips (`2:3`/`9:16`)->1 master.
4. **Place & open**: `presetId`, `/mcp/upload`, one `design_patch` as **ONE single complete finished artwork layer** (do **not** pre-slice into 5 chunks), `design_inspect_canvas`, `design_open_canvas({ artworkId })` once. **Text layer choice belongs to the user**: keep image-text.

---

## B1: Visual Self-Critique, Resolution Refinement & 429 Tolerance

1. **Technical floor + 4-dim critique** (`view_image`/`design_inspect_canvas`, 0 renders, ≤8 views; `includeSeamAudit: true` returns `ΔE76` + flat-band height per cut as **diagnostic**, never an automatic aesthetic rejection):
   - **7 defects**: (a) cuts (`600..3600`; mob `450..2700`) & joins for clipped text/razor cuts, (b) topology (reject 3 consecutive equivalent image+text splits or core purchasing reasons carried only by text unless asked, 3+ L/R zig-zags/3+ centered stacks, flat scale, or physical proofs as line icons), (c) type drift/typos or wrong selected listing language, (d) color/light/identity drift or hard photo-box slabs (`ΔE` spikes on seamless pages), (e) hero occlusion, (f) warped hands/leaders, (g) physics/claim truth (sealed-product mist, cast shadows, readout=state, claimed parts, true-end brackets, KPI value+label).
   - **4 dims & 25% check**: *Expressiveness* (category-native language; intentional tonal shifts OK if cut-safe; no tics/mashups/cloned poses), *Synergy* (no floating wall text), *Rhythm* (tonal breathing), *Usability*. Flag zig-zag/centered-stack monotony and crowding, weak scale, physical-proof icons; trim copy, shrink scale, open whitespace. High `seamAudit` ≠ quality.
2. **Bounded refinement & Stage 3**:
   - Whole redo **≤1×** total, then report gaps honestly; local flaws **≤2×/zone** (never rectangular tile replacement; B1 Std `≤8`).
   - **Holistic Refinement (seamless)**: revise the **unified master holistically** (draft + product photo, continuous ground)—**never** generate an isolated `970×600` rectangular tile.
   - **Corridor-Anchored Stage 3** (strictly `< 85%` target-width low-width upscaling recovery across matching calm ground): overlapping bands, `ref_band_i` + high-res product photo + ground + copy: *"Preserve Master typography. Re-render labels from supplied copy. Never transcribe or reproduce malformed glyphs from the crop. Verify wording/numbers/units."* Scale proportionally; **smoothstep-feather** (`~40–60px`).
   - **Modular variant**: crop-safe margins `(1 - R_src / R_dst) / 2` vertically when `R_src < R_dst` (horizontal: `(1 - R_dst / R_src) / 2`).
   - **Dense/CJK fallback**: after 1–2 **failed** retries, swap only that block to clean ground + native text (`design_fonts_list`).
   - **Single-screen redo (modular only)**: Hero first, then product photo + approved Hero + Style & Typography Bible + copy.
3. **Bounded `429`/`503` tolerance**: backoff, retry **up to 2 times**. **Never** silently abandon generation or collapse into PIL recropping/tiling. Else keep canvas, ask for user images.

---

## Split: Layer Extraction & Atomic completeSplit

- Keep the finished artwork unified until the user clicks **Split** (`mode: "decompose"`) or asks to edit specific parts.
- **`analyzeOnly: true`** (one-shot auto-detect on first Split entry, or explicit **Re-detect sections** with `explicitRedetect: true`): run `design_decompose_scan` / `design_suggest_layers` with real non-uniform visual-module `[0,1]` `bbox`es and **zero** canvas edits. Never assume equal-height A+ bands; A+ multi-module ZIP export slicing lives strictly in Export (`design_export_modules`).
- **Confirmed raster Split**:
  1. Generate clean opaque background plate + transparent RGBA foreground sub-image(s) in parallel (unique canonical filenames). Upload the full-size opaque plate **without** matting or trimming (`POST /mcp/upload?filename=plate_v1.png`); apply `matting=auto_border&tolerance=10&trim=1` (or `trim=1` on RGBA outputs) **only** to foreground cutouts. Verify plate dimensions and opacity before committing.
  2. Commit plate replacement + child foreground/text layers + newly needed hosted `root.customFonts` in **ONE `design_patch`** (do **not** split `root.customFonts` into a separate pre-patch first, because bumping `revisionId` invalidates the queued Split command's `baseRevisionId`).
  3. **Atomic `completeSplit` (when advertised)**: pass `completeSplit: { commandId, targetElementId, plateId, childIds }` together with `expectedRevisionId` (`baseRevisionId` from `design_pull_commands`) and `expectedNotesEpoch`. It is mutually exclusive with `clearAnnotationIds` and atomically writes the revision and consumes only that Split command. On legacy servers lacking `completeSplit`, do **not** pass `clearAnnotationIds` on a reserved Split command.
  4. Verify one undo restores the intact master and subsequent copy edits cost `0 GEN`.
- **Upfront Pre-Split `design_aplus_ingest_master` Boundary**: Default B1 stays on official `presetId` + `design_patch`. Use `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, ...)` + `design_aplus_ingest_master` only when the user explicitly requests a fully pre-split editable `aplusPlan` canvas upfront (text-free plates, transparent cutouts, native text layers). On `APLUS_MASTER_ASPECT_INFEASIBLE` or `APLUS_DECOMPOSITION_INCOMPLETE`, preserve the master visual and offer B2.

---

## B2: Bottom-Up Pre-Approval (0 GEN)

Viewing static exemplar study images never grants image-generation permission. Make **strictly 0 image generation calls** before user approval.

- **Language & restraint**: Reply in chat language; default A+ copy to English (even Chinese prompts, notes, or structural references) unless another marketplace/copy language is requested (keep verified quantities, units, model IDs, and proper names). Concise headlines, generous negative space, light-to-medium type. Plan content + info-increment test before picking modules (avoid mechanical one-bullet-one-card layouts).

1. **Continuous canvas vs. fixed slicing**: Design variable-height beats freely inside compliant total height (Standard `<= 970×3000`, Premium `<= 1464×4200`); `design_export_modules` slices fixed heights at export.
2. **Reference fidelity tiers (when borrowing a reference A+)**:
   - Measure the reference screen by screen first: module count, height types (`970×600` vs `970×300`), internal layout, `imageSide`, tile count, scrim direction, text placement.
   - **Tier 1 — Exact Standard-Module Reproduction**: sections match `970×600`/`300` roles (`hero_banner`, `feature_mosaic`, `feature_triptych`, `feature_split`, `feature_dual`, `scene_grid_2x2`, `lifestyle_showcase`, `callout_banner`, `spec_table`, `comparison_chart`).
   - **Tier 2 — Continuous-Canvas Variable-Height Composition**: `aplusPlan: { arrangement: "custom", modules: [...] }` and native `layout-*` bounds via `design_patch` (`feature_mosaic`/`feature_triptych` cap at 3 tiles, `scene_grid_2x2` at 4).
   - **Tier 3 — Total-Height Adaptation**: disclose exact height/width deltas when a reference exceeds A+ limits.
3. **Without a reference A+**: Follow the Quick Index 14-exemplar study (shared capability detection, retry, `visual_degraded` recovery; vision-only isolation), picking **≥1 Priority Group A (`S1–S4`)** anchor alongside de-boxed **Priority Group B (`1–10`)** proof ideas unless modular bands are requested; vary camera angle/action across beats, run 2-route comparison + 25% text-obscured check.
4. **Build, open & wait**: `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, ...)` (970px) or `presetId: "aplus_premium_7mod"|"aplus_premium_mobile_7mod"` (Premium, no `aplusPlan`), or `design_layout_blueprint`; `design_open_canvas({ artworkId })` once. Reorder via `moduleOrder`; edits stay `0 GEN`. Stop on layout-only/no-gen; else wait for approval.

---

## B2: Bottom-Up Post-Approval Fill

1. **Re-read state & export layout guide**: Re-read current revision, then call read-only `design_aplus_layout_guide(artworkId)` (0 renders) before generating. Use `mossLayout` (`mossLayout.layout` pure MOSS-Image Layout JSON, `abs_centralized` `yxyx`, 16-multiple dims, NO wireframe image). Treat every `label: "text"` item as a reserved, non-renderable typography safe zone (calm, text-free, high-contrast for live editable text). Obey `nearestHostRatio`, `coverCropSafeArea.visibleNormBox`, `slotNegativeSpaceHints`, and `placementMethod` (`design_slot_place` vs `design_patch` for `layout-*`).
2. **Hero first & S/L/P lock**: Generate `slot_hero` first (authorized product photos only; never pass exemplar study images, reuse unrelated-project images, or copy third-party marks), upload unique filename, place via `design_slot_place`, lock subject/lighting/palette via `design_studio_update`.
3. **Fill confirmed slots**: Call `design_image_brief` -> pass each slot's `mossLayout.layout` + distilled 7-element prompt (design angle/action/detail to support adjacent copy, varying pose across slots) to the host image tool -> unique upload -> `design_slot_place` (`briefRunId`; `design_patch` for `layout-*`). Bounded `429`/`503` 2-retry rule (no PIL recrop collapse).
4. **Full-page visual QA**: Compare the filled final against the confirmed 0-GEN layout (and original reference A+ if provided): 25% text-obscured + airiness/crowding check, no cloned poses or unillustrated text, bidirectional rhythm with scale jumps, photo proof over icons, calm transitions, selected listing language check, identity fidelity, cut-safe copy, and `design_inspect_canvas` (optional `includeSeamAudit: true` diagnostic). Reserve `design_render_preview` for user-requested previews. Support `0 GEN` copy edits, single-slot redo (`expectedSourceSha256`), and single-render `design_export_modules` ZIP export **only** — never call both `design_export` and `design_export_modules` on the same A+ delivery (saves 50% render quota; manual upload in Amazon Seller Central A+ Content Manager).
