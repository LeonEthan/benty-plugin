# Amazon A+ Dual Playbook Execution Guide (Top-Down B1 & Bottom-Up B2)

Read `aplus-golden-patterns.md` alongside this guide for Amazon A+ design tasks.

---

## 1. Intent-First Routing (Never Route by Attachment Type)

Classify every request by the user's **explicit intent**, never merely by whether a product photo or reference A+ is attached. You can call read-only `design_aplus_route(prompt, hasProductPhoto?, hasSellingPoints?, hasReferenceAplusImage?, artworkId?)` (0 cloud renders) to get the deterministic routing decision:

| User Intent | Route | Image Gen Before Confirm | Key Behavior |
|---|---|---|---|
| Bare launch (`"Open Benty Studio"`, `"打开画布"`, empty) | Launch | 0 | `design_open_canvas({})` in 1 call (unchanged) |
| Resume / reopen (`"打开上次的稿"`, `artworkId`) | Resume | 0 | `design_list_artworks` → `design_open_canvas({ artworkId })` (unchanged) |
| Poster / Key Visual brief (without A+ intent) | Playbook A | Per brief | Existing Poster workflow (unchanged) |
| Explicit no-gen / layout-only / borrow structure (`"不生图"`, `"禁止生图"`, `"先排版"`, `"只借布局"`, `"参考这张 A+ 的结构"`) | **Bottom-Up (B2)** | **Strictly 0** | Draw exact 1:1 editable layout first; stop after layout if layout-only / no-gen |
| Product photo(s) (with or without selling points) asking to `"直接做一套完整 A+ / 出成品"`, OR reference A+ asking `"按风格直接出成品"` | **Top-Down (B1)** | Allowed | Skip wireframe gate; prioritize visual craft into a compliant A+ canvas; decompose/edit layers on demand |
| Ambiguous A+ brief (even with product photo or reference attached) | **Bottom-Up (B2)** default | **0** | Default safely to layout-first (0 GEN) or ask 1 concise clarifying question |

- **Same reference A+ rule**: Borrow structure → **Bottom-Up (B2)**; match style for direct finished set → **Top-Down (B1)**.
- **Explicit constraint wins**: `"不生图"` / `"禁止生图"` / `"先排版"` always overrides attached product photos.

---

## 2. Playbook B1 — Top-Down (Visual-First Complete A+ → Editable Canvas → On-Demand Layer Decomposition)

Goal: Given product photo(s) (single or multi-angle) plus any user-supplied copy, selling points, specs, or brand info—or minimal input (photo + brief ask)—first design a **high-craft complete Amazon A+ visual sequence** via the host built-in image tool, place it cleanly into an editable official-preset Benty canvas ready for compliant ZIP slicing, and **decompose/rebuild editable text or product layers on demand** (only when the user asks to edit copy, swap a product, or split layers).

### Step 1: Narrative-First Selling-Point Sequence & Cross-Case Layout Plan
- Use all supplied product photos and verified facts. When the user supplies only photo(s) with minimal text, observe genuine visible product features directly from the photo(s) without fabricating unverified numbers, ratings, or brand names.
- **First map out the entire page's expression logic and selling-point order** before picking any layout:
  - **Screen 1 (Hero)**: High-impact large-format visual to capture immediate visual attention and showcase the hero product unmistakably.
  - **Screens 2..N**: Choose the right screen count for the story (typically 3–5 screens for Standard A+ `970px`, or up to 7 screens for Premium A+ `1464px`), and match each selling point to the visual grammar that best communicates that specific point by **flexibly combining moves across all 10 in-sample cases** in `aplus-golden-patterns.md` (never restricting yourself to one similar category or repeating generic horizontal split bars).

### Step 2: Input-Side Style & Typography Lock + Official A+ Visual Generation
- **Official Verified Amazon Seller Central Specs** (RGB/sRGB PNG or JPEG, ≥ 72 DPI, `< 2 MB` per uploaded slice):
  - **Standard (Basic) A+ (`970px` wide, max 5 modules/ASIN)**: `970×600` (`aplus_hero`), `970×300` (`aplus_module`), stacks `970×3000` (`aplus_std_5mod`, 5×600), `970×2700` (`aplus_std_5mod_mixed`, 4×600 + 1×300), `970×1800` (`aplus_std_3mod`, 3×600).
  - **Premium A+ (`1464px` desktop / `600px` mobile, max 7 modules/ASIN)**: Desktop `1464×600` (`aplus_premium`), `1464×3000` (`aplus_premium_5mod`), `1464×4200` (`aplus_premium_7mod`); Mobile `600×450` (`aplus_premium_mobile`), `600×2250` (`aplus_premium_mobile_5mod`), `600×3150` (`aplus_premium_mobile_7mod`).
  - **Brand Story (1 module above A+)**: Desktop `1464×625` (`aplus_brand_story_desktop`), Mobile `463×625` (`aplus_brand_story_mobile`).
- **Overall A+ Output Dimensions vs. Sub-Image Aspect Ratios**:
  - Do **not** pass a single `9:16` or `16:9` image as a whole multi-screen A+ page—final A+ canvases and exported slices must strictly match official Amazon A+ dimensions above (with crisp native width `≥ 970px` / `≥ 1464px`).
  - **Sub-images and internal panels** (e.g., narrow vertical columns in a 3-col triptych, square/portrait/wide tiles in a grid or Bento) freely use whatever aspect ratio best fits their slot (`9:16`, `3:4`, `1:1`, `4:3`, `16:9` are all valid for sub-images!).
- **Input-Side Style & Typography Lock + Diversity & Pre-Generation Prompt Audit (Primary Prevention Control)**:
  - Typography/style inconsistency and visual homogenization should be prevented **upfront at the prompt level**, not patched blindly afterward. Before firing ANY image generation call:
    1. **Typography DNA**: Specify the exact headline/eyebrow/body typographic pairing (e.g., high-contrast editorial serif headline + tracked geometric sans eyebrow/body, OR bold geometric sans uppercase headline + neutral sans body), consistent weight hierarchy, casing rule, text ink colors on light vs. dark surfaces, and generous edge safe margins (`≥ 8%` inset from top/bottom/side edges so `cover` framing never crowds text near slice cuts).
    2. **Visual & Photography DNA**: Lock one cohesive lighting temperature/quality, color grade, surface/material family, photographic realism level, and product fidelity/proportions across all modules—while intentionally varying tonal cadence (light vs. dark) so consecutive screens feel authored, not repetitive.
    3. **Visual Diversity & Anti-Homogenization Rules (Mandatory Across Modules AND Within Multi-Panel Grids)**:
       - **Never let adjacent modules or sibling sub-panels (3-col triptychs, 2×2 scene matrices, Bento tiles) look near-identical!** Generic prompts ("three lifestyle scenes" / "four everyday scenes") collapse into copy-pasted camera distance, identical standing posture, identical lighting, and monotonous backgrounds.
       - For **every module and every sub-panel inside a multi-panel grid**, explicitly specify distinct, concrete visual variables while staying inside the shared brand aesthetic:
         - **Camera distance & angle**: mix wide environmental shot, medium 3/4, low-angle hero, overhead flat-lay, and tight tactile macro—never repeat the same straight-on framing across 3 consecutive panels.
         - **Action / posture / interaction**: vary seated vs. striding vs. hands-on interaction vs. resting architectural composition (rather than 3 identical static poses).
         - **Environment, surface & secondary props**: give each panel a distinct grounded setting and surface material (e.g., sunlit stone steps vs. café bistro tile & timber chair vs. warm linen indoor threshold; or brushed steel bar vs. sunlit oak counter vs. dark slate prep station), plus distinct time-of-day light character (morning window beam vs. crisp outdoor noon vs. warm golden-hour rim).
    4. **Mandatory Pre-Generation Prompt Audit Gate (Review Prompts BEFORE Calling Any Image Tool)**:
       - Lock the **exact per-screen copy** (headlines, subheads, callout labels, verified numbers/units) and draft the complete Stage 1 Master prompt and/or all per-module prompts FIRST, mapping each screen explicitly as `claim → evidence → region geometry` (writing exact region placement, relationships, and finished copy directly into the image prompt), then pause and run one holistic **Pre-Generation Prompt Audit** before invoking the image model:
         - *Finished-artwork copy completeness & typography unity*: By default in Playbook B1, does Stage 1 include the complete finalized copy & typography rather than `no text` / blank copy bands (unless the user explicitly asked for editable/unbaked text)? Do all modules share the exact same font pairing, casing, ink palette, and safe margins?
         - *Structural topology & layout rhythm (`aplus-golden-patterns.md` §1 Rule #2)*: Audit actual planned **region geometry** (never judge by preset `role` names!). Unless explicitly requested, **fail and rewrite** if 3 consecutive screens collapse into equivalent single-product + title splits (mirroring left/right or changing camera angle/surface/action does NOT count as structural change). For 4+ screens with multiple grounded proof points, aim for at least two distinct evidence-bearing structures without forcing cluttered grids or inventing features.
         - *Scene & content diversity*: Are camera angles, framing distances, poses/actions, settings, and props genuinely differentiated across every module and every sub-panel inside triptychs/2×2 grids?
         - *Content grounding & reasonableness*: Is the hero product unobstructed in full-product/scene frames (while detail panels cleanly isolate genuine visible features), are callouts anatomically accurate, and are zero unverified specs/brands invented?
       - Rewrite and enrich any vague, repetitive, structurally collapsed, text-stripped, or contradictory prompt **before** spending a single image-generation call.
- **Visual-First Generation SOP — Primary Route: Two-Stage Full-Page Finished Master → Split → Dual-Reference High-Res Refinement**:
  - When generating a multi-screen Top-Down A+ page (3–5 Standard `970px` modules or 5–7 Premium `1464px` modules), prefer this proven **Two-Stage Top-Down Pipeline** (see `aplus-golden-patterns.md` §0):
    1. **Stage 1 — Full-Page Finished-Artwork Master Sheet (Direct Ultra-Tall on Codex OR Borderless `9:16` Pillarbox when Capped)**:
       - **Finished-Artwork Standard by Default**: Treat Stage 1 as the authoritative **complete finished A+ design**—generate the full page **WITH its finalized art-directed typography** (headlines, subheads, callout labels, leader lines/badges) integrated in one pass. Do **NOT** prompt `no text at all` or reserve blank empty bands for later native canvas text unless the user explicitly requests editable/unbaked text (which stays in B1 unless they also ask for layout-first or no-gen). Minor softness on tiny copy at Stage 1 width is expected and corrected at full resolution in Stage 3—never strip text out of the Master to avoid Stage 1 softness. For verified spec tables or comparison charts, represent their visual role cleanly in the Master and deliver them as native `table`/`chart` elements in production without waiting for image-gen failure.
       - **Path A — Host supports direct ultra-tall ratios (e.g., Codex `image_gen` via prompt-guided vertical ratio)**: Request the full vertical A+ stack directly in one image at the target `W:H` proportion (e.g., `~1:3` for a 5-module `970×3000` stack, or `970:1800` for 3 modules, with zero side margins needed). Avoid unintended white gaps *between* modules—internal Bento gutters, triptych hairlines, and callout leader lines *inside* a module are welcome whenever the planned structure uses them.
       - **Path B — Host caps at standard ratios like `9:16` (e.g., Antigravity `image-generator`)**: Compute `R = canvasWidth / canvasHeight` (e.g., `970 / 3000 = 0.3233`). Inside a `9:16` (`0.5625`) canvas, the central A+ strip occupies `R / 0.5625` width (`~57.5%`, with `~21.25%` pure `#FFFFFF` left/right margins). When local tooling (`sharp`/PIL) is available, generate a lightweight `900×1600` **borderless** pillarbox guide (`#FFFFFF` sides + flat `#F4F1EC` center column, **ZERO horizontal stroke lines between modules** so the model never inserts unintended white seam gaps!) and pass it with the product photo(s).
       - Generating the whole finished vertical A+ page in a single diffusion pass naturally locks cross-screen typography, lighting direction, color grade, visual-to-type proportions, and seamless transitions.
    2. **Stage 2 — Active Stage 1 Review (25% Thumbnail Gate), Auto-Trim & Module Reference Slicing**:
       - Trim `#FFFFFF` side margins if Path B was used, then **visually inspect Stage 1 at 25% thumbnail zoom AND full detail BEFORE Stage 3**!
       - Remember Stage 1's pixel width is typically below production `970px`/`1464px` Amazon upload specs—**never ship Stage 1 directly**; treat it as the authoritative global finished visual blueprint.
       - Check actual region geometry (ignoring color/camera changes) against `aplus-golden-patterns.md` §1 Rule #2 (including its explicit user-request exception): if the Stage 1 Master fails Rule #2 or structurally breaks, **redo Stage 1 once** with explicit region geometry (and if Stage 1 still fails, fall back to targeted per-screen generation). If global structure is strong with only local flaws (soft worn-product details, small-text typo/garbled glyphs, slightly off leader line), log those exact surgical fix instructions—**including every misspelled/soft label paired with its exact locked copy**—for Stage 3.
       - Slice the trimmed Master Strip along the module boundaries into per-module reference crops (`ref_mod_1.png` .. `ref_mod_N.png`).
    3. **Stage 3 — Dual-Reference Per-Module High-Res Refinement (Throttle Concurrency to 2–3)**:
       - For each module `i = 1..N`, call the host image tool at high-res landscape (`3:2` or nearest fitting module ratio, keeping concurrency ≤ 2–3 to avoid transient capacity `503`s) using **three explicit authoritative sources**:
         1. **`ref_mod_i.png`** → composition, visual hierarchy, typographic style, placement, lighting, palette, and cross-seam continuity;
         2. **Original high-res product photo(s)** → exact product geometry, texture, hardware, and real markings;
         3. **Exact per-screen locked copy** (passed verbatim from Step 2 Audit) → exact wording, spelling, numbers, and units.
       - Include this anti-garble instruction in every Stage 3 prompt: *"Preserve the Master's typography design and placement. Re-render every label from the exact supplied copy. Never transcribe or reproduce malformed glyphs from the crop. Verify wording, numbers, and units at full resolution."* Also apply any Stage 2 surgical fix notes and `≥ 8%` top/bottom safe margins (so `3:2 → 970×600` `cover` framing never clips edge labels).
       - **Dense Copy / CJK Local Fallback**: Keep finished image-text by default (including concise CJK headlines) and verify characters at full resolution. If a specific dense paragraph, tiny label, or complex CJK block still fails legibility after the 1–2 retry budget, fall back **only for that block** to a clean background area + native editable Benty text layer (verifying actual hosted font coverage via `design_fonts_list`, especially for Japanese/CJK, and never duplicating baked text).
       - **Product Prominence Rule**: Keep the **hero product clearly visible, fully in frame, unobstructed, and visually dominant** on Hero, full-product, and lifestyle/lookbook frames (never let limbs/clothing, foreground props, shadows, badges, or accidental edge crops hide it); **detail, macro, and material-proof panels** may crop tightly onto genuine visible components/textures to prove craft.
       - **Artistic Typography & Natural Integration by Default**: Keep the Master's finished image-integrated typography and natural scene lighting intact—do **not** strip text into blank bands or force pasted cutouts on empty pedestals unless explicitly requested.
  - **Fallback / Single-Screen Redo Route (Per-Screen Style-Bible + Hero Anchor)**: For 1–2 module tasks, single-screen regenerations, or whenever Stage 1 master generation collapses or local cropping is unavailable, inherit the **same finished-artwork default** (integrated art-directed typography from exact locked copy unless editable/unbaked text is requested): generate Screen 1 (Hero) first, inspect it, and pass **both the original product photo(s) AND the approved Screen 1 Hero** (plus the shared Style & Typography Bible, exact copy, and explicit per-screen region geometry) into every subsequent screen.

### Step 3: Mandatory Proactive Visual Self-Review & Final Assembled Whole-Page Re-Check
Never treat raw generation outputs—or local fallback picks—as automatically ready to ship. Inspect **both the Stage 1 Master Sheet** (before Stage 3) **and the final assembled sequence of chosen Stage 3 screens** together visually (at 25% thumbnail zoom and full detail, using `read_file` on each image and/or reviewing the assembled canvas) acting as a strict Art Director / QA reviewer—**never use preset `role` metadata or prompt labels as a proxy for actual rendered structure**:
1. **Check All 5 Salient Defect Categories**:
   - **Whole-page structural topology (`aplus-golden-patterns.md` §1 Rule #2)**: Verify the final assembled picks satisfy Rule #2 in full (including its explicit user-request exception) and did **not** regress after rolling back a local retry. If a local fallback causes a Rule #2 failure, regenerate that screen with a distinct evidence-bearing structure rather than accepting a collapsed sequence.
   - **Typography consistency & craft**: Font family/style drift between screens (e.g., serif on Screen 1 suddenly switching to generic sans on Screen 3), inconsistent casing/weight, misspellings/garbled letters, low-contrast unreadable text, or text hugging slice edges.
   - **Cross-module visual consistency**: Jarring color-temperature or lighting shifts, photographic vs. overly glossy/3D-render mismatch, or product geometry/material/color drifting from the source photo.
   - **Product occlusion or weak prominence**: Hands, clothing, props, foreground edges, shadows, or overlays covering or shrinking the hero product on full-product/scene frames.
   - **Aesthetic quality & image-gen bugs**: Homogenized sibling panels, cluttered grids, warped hardware, distorted anatomy/hands, leader lines pointing to the wrong feature, or hallucinated logos/numbers/specs.
2. **Proactively Regenerate to Fix Salient Issues (Before User Handoff)**:
   - Whenever any screen shows a salient defect above, **fix it proactively before delivering to the user**: diagnose the exact flaw, tighten that screen's prompt (keeping the shared Style & Typography Bible + product photo + best anchor screen), and **regenerate only the offending screen(s)** (budgeted to 1–2 targeted retries per defective screen so you don't waste quota on minor nitpicks).
   - Re-inspect the updated **assembled full page** visually to confirm the defect is resolved without re-introducing structural repetition.

### Step 4: Place Into Compliant Editable Canvas & Decompose On Demand
1. **Default Visual-First Path (Recommended unless the user asks upfront for pre-split editable copy/cutouts)**:
   - Create the matching official built-in preset canvas: `design_create(title, presetId: "aplus_std_5mod" | "aplus_std_3mod" | "aplus_std_5mod_mixed" | "aplus_premium_5mod" | ...)` (this stamps verified Amazon export crop slices automatically).
   - Upload each finished refined screen via `POST /mcp/upload` with unique canonical filenames, and place them onto the canvas in one `design_patch` as cleanly separated, individually selectable screen layers (`mod_1_visual` .. `mod_N_visual`; variable-height visual beats on the continuous canvas are welcome as long as small copy stays clear of export cut seams). **Splitting the Master into selectable screen layers serves two purposes**: compliant fixed-height ZIP slicing (`design_export_modules`) **and** clean per-screen AI refinement (brush edits, single-screen redo) or manual secondary editing later.
   - **Text layer choice belongs to the user**: Keep clean, accurate image-integrated typography intact as image-text. Do **not** forcibly split clean text into editable canvas text layers or stack duplicate text over it (use native `table`/`chart` elements directly only for verified spec tables/charts, or native text locally if a dense/CJK block failed legibility).
2. **On-Demand Editing / Splitting (When the user later asks to edit text, swap a product, or split a screen)**:
   - Target **only** the requested screen—leave every untouched screen pixel-identical!
   - To edit baked text or swap a product on a visual-first screen: either run a single-screen image redo with updated exact copy, OR run targeted layer decomposition for that screen (generate a clean background plate without the old text/product + transparent RGBA cutout via `/mcp/upload?matting=auto_border&tolerance=10&trim=1` and/or rebuild the requested editable `text` layer on top), committed in one `design_patch`.
   - **Upfront Pre-Split `design_aplus_ingest_master` Boundary**: Because `design_aplus_ingest_master` defaults to `preserveTextLayers: true` (which keeps existing native text layers without erasing baked image-text), default B1 stays on official `presetId` + `design_patch`. Use `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, ...)` + `design_aplus_ingest_master` **only** when the user explicitly requests a fully pre-split editable `aplusPlan` canvas upfront—supplying clean text-free module plates, transparent product cutouts, and existing native text layers (while keeping the complete finished Master as visual reference).
3. **Host-Unavailable & Feasibility Fallbacks**:
   - If host image generation is unavailable or out of quota, accept user-supplied images without calling paid APIs or asking for API keys/Credits.
   - If structured master ingest fails (`APLUS_MASTER_ASPECT_INFEASIBLE` / `APLUS_DECOMPOSITION_INCOMPLETE`), preserve the master visual, explain limitations honestly, and offer Bottom-Up (B2) fallback.

---

## 3. Playbook B2 — Bottom-Up (Layout-First `0 GEN` — With or Without Reference A+ → Layout-Guided Full Reproduction)

Goal: Whether given a **reference A+ image** (borrow layout structure) or **no reference image** (user wants layout-first / no-gen wireframe before generating visuals), first draw an **accurate editable layout** (`0 GEN`), then—once confirmed—fill every confirmed slot cleanly while keeping module structure, sub-column splits, visual zones, and text zones aligned.

### Core Principle: Continuous-Canvas Visual Design vs. Fixed-Height A+ Export Slicing
Amazon A+ renders uploaded static slices (`970×600` / `970×300` for Standard, max 5 per ASIN; `1464×600` for Premium, max 7 per ASIN) stacked vertically with **0px gap**, displaying them to shoppers as **one seamless continuous vertical image**. Therefore:
- **During Design (Visual Composition)**: Visual sections do **NOT** need to be locked to fixed `600px` or `300px` heights! Compose variable-height visual sections freely across a continuous vertical canvas whose total height equals a compliant stack of Amazon export slices (up to `970×3000` for Standard 5-module or `1464×4200` for Premium 7-module), including cross-seam layers (`allowCrossSeamPlacement: true`) or custom `layout-*` regions.
- **During Export (`design_export_modules`)**: Fixed-height Amazon A+ upload specs are enforced strictly at **export slicing time**—Benty renders the continuous canvas once and slices it cleanly into compliant fixed-height PNGs/JPEGs (`< 2 MB` each) that Amazon stitches seamlessly back together (keep small body copy clear of export cut lines when possible).

### Reference Reproduction Fidelity Tiers (When Borrowing a Reference A+)
1. **Tier 1 — Exact Standard-Module Reproduction**: Reference visual sections align with standard `970×600` / `970×300` roles (`hero_banner`, `feature_mosaic`, `feature_triptych`, `feature_split`, `feature_dual`, `scene_grid_2x2`, `lifestyle_showcase`, `callout_banner`, `spec_table`, `comparison_chart`).
2. **Tier 2 — Continuous-Canvas Variable-Height Composition**: Reference contains variable visual heights (e.g., `780px` hero + `420px` band) that fit inside a continuous compliant canvas. Compose the exact variable-height visual rhythm freely using custom `layout-*` regions (`design_patch`) and let `design_export_modules` slice fixed containers at export time.
3. **Tier 3 — Total-Height Adaptation**: Reference exceeds the Standard 5-module (`970×3000`) or Premium 7-module (`1464×4200`) ceiling or uses a non-standard width. Disclose the exact delta explicitly and propose the closest compliant adaptation.

### Turn 1: Structural Layout (`0 GEN`)
1. **Plan or Measure the Target Structure**:
   - **When given a reference A+**: Measure it screen by screen (never collapse a 5-screen heterogeneous reference into 3 generic rows)—count exact modules (`N` screens) and height types (`970×600` vs `970×300`), and capture each module's **exact internal composition**, `imageSide`, tile count, scrim direction, and text placement.
   - **When given no reference A+**: Plan the selling-point sequence and distinct module structures across the 10 in-sample cases per `aplus-golden-patterns.md` §0–§1 (Rules #1–#8).
2. Call `design_create(scenario: "aplus", layoutFirst: true, aplusPlan, ...)` matching the planned or reference structure (and refine custom `layout-*` bounds with `design_patch` if Tier 2).
3. **Mandatory Confirmation Gate (`0 GEN`)**:
   - **Make strictly 0 image generation calls in Turn 1.**
   - Present the editable wireframe canvas and wait for user approval or adjustments. If the user only asked for layout / no-gen, stop here.

### Turn 2: Layout-Guided Full Reproduction (After User Confirmation)
1. **Export Layout Guide BEFORE Generating Any Image (`design_aplus_layout_guide`)**:
   - Call read-only `design_aplus_layout_guide(artworkId)` (0 monthly render quota) FIRST, before calling any host image tool.
   - Read each region's `nearestHostRatio`, `coverCropSafeArea.visibleNormBox`, `slotNegativeSpaceHints` (normalized strictly to THAT slot's `[0..1, 0..1]` box), and `placementMethod` (`"design_slot_place"` for blueprint slots; `"design_patch"` for custom `layout-*` shapes).
2. **Generate Layout-Faithful Visuals Across ALL Confirmed Modules**:
   - Establish Hero (`slot_hero`) first using the new product photo(s) + exact `nearestHostRatio`, `coverCropSafeArea`, and `slotNegativeSpaceHints` from `design_aplus_layout_guide`, upload with unique filename, place via `design_slot_place`, and lock S/L/P reference chips via `design_studio_update`.
   - Fill **every remaining confirmed slot** (`design_image_brief` → host image tool obeying `design_aplus_layout_guide` → unique filename upload → `design_slot_place` for `placementMethod: "design_slot_place"`, or `design_patch` for `placementMethod: "design_patch"`), never reusing images across unrelated projects or copying third-party marks.
3. **Visual QA & Delivery**:
   - Verify the Layout-Faithful Final against the confirmed 0-GEN Layout (and against the Original Reference A+ side by side when a reference A+ was provided): check module count, vertical rhythm, sub-column splits, text wrapping/bounding boxes, and clean editable typography (report any minor wrapping or height delta honestly).
   - Support surgical single-headline edits (`design_patch`, 0 GEN), single-slot redo (`design_image_brief` + `design_slot_place`), save/reopen, whole-canvas `design_export`, and Free `1×` module ZIP `design_export_modules` (1 cloud render total, manual upload in Amazon Seller Central A+ Content Manager).
