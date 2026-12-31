# Amazon A+ Visual Study Index & Fallback Grammar

Read only `## Quick Decision Flow & 14-Exemplar Index` on the happy path (`<= 3.5 KiB`). Read `## Universal Visual Judgment & Distilled Prompts` for transferable design principles & non-A+ framing, and `## Fallback Visual Grammar` only when `visualStudy` images are absent or marked `visual_degraded`.

## Quick Decision Flow & 14-Exemplar Index

**14 in-sample cases**: **S1–S4** (`overview-s.jpg`) anchor seamless canvas-architecture/ground; **1–10** (`overview-b.jpg`) proof ideas—strip modular box shells, float borderlessly. Never pass study images to `image_gen`/`image-generator`/`generate_image` or copy one beat order.

1. **Audit**: Photos->visible/verified/unknown. Lock product identity, never camera angle; keep quantities, units, model IDs, proper names. Reply in chat language; default A+ copy to English (even Chinese notes/refs) unless another marketplace/copy language requested.
2. **Study**: Honor clarification/non-build routes first. `design_aplus_route` (`visualStudy: "v1"` if advertised)->`design_aplus_study` (when advertised, 1–3 details; seamless B1 picks ≥1 `S1–S4`; prefer ≥1 cross-category). Log `relation->adapt/reject`: product-specific action, camera, lighting, and scale. Missing/`visual_degraded`: retry once via `design_aplus_study(view: "overview")` or `"detail"`; if still missing or unadvertised, log `visual_degraded` (no pass claim) & read `## Fallback Visual Grammar`.
3. **2 routes (0 GEN)**: Distinct evidence organization and focal paths; pick in one sentence by fact coverage, first-glance clarity, zero fabrication, narrow-screen readability, and rhythm.
4. **6 Seamless Techniques** (unless modular requested): (1)*Unified Ground Continuity*; (2)*Atmospheric & Mist Feathering*; (3)*Edge-Bleeding Bridging Props*; (4)*Cross-Beat Straddling & Flow Guides*; (5)*Borderless Floating Proof Elements*; (6)*Calm Stitching Corridors & Cut-Safe Copy* (empty ground at joins, zero glyphs/props/hands/arrows crossing; copy clear of 600/300px cuts). `claim->proof->relation->scale->bridge->copy`; `5 × 970×600` cuts, not slabs.
5. **25% check**: Hide text (pre-gen and post-gen); reject 3 consecutive equivalent image+text splits or core purchasing reasons carried only by text (verified facts that can only be labeled stay allowed), 3+ L/R zig-zags (side/angle flips repeat), 3+ centered stacks, or physical proofs as line icons (even from `S1`). Prove behaviors/liquids/textures/details via macro/circular photos or cutaways (icons: abstract facts/closers only, warranty/voltage/BPA-free). Alternate asymmetric bleeding macros/collages/brackets with centered borderless 2–3-col photo rows/hairline strips (verified specs); jump scale (full↔macro↔lifestyle). Brief on sparse facts; reject crowding & hard photo-box slabs (`ΔE` spikes) on continuous atmospheric ground with generous breathing room & light-to-medium type; trim copy, shrink scale, open whitespace.

|ID|Relation|Transfer|
|---|---|---|
|S1|Pour->pan; dashed guide; edge|Action bridges; open center|
|S2|Dark field; pour; 3-up|Light/liquid unify tone|
|S3|Fade; hand foam; 4 dishes|1 big+macros; skip face|
|S4|White fade; cutaway; fan|Scale: use->choice->home|
|1|Lineup; dark proof; dial|Big proof vs small action|
|2|Swirl+tilt; bars; 3 media|Mood->proof (skip claims)|
|3|Drop; paired crops; leaders|Split mechanism/target|
|4|L/R type; macro; portrait|Hue/weight reset pace|
|5|Action; curve+3 views; dusk|1 path beats 3 circles|
|6|Glow stat; strip; leaders|Size by weight; touch|
|7|3-up mech; hand use|Action proves; <5 OK|
|8|Inset+shoe; diag split; 3+grid|Object->material->human|
|9|Office; exploded; 4 folds|Cutaway only if useful|
|10|Ring; 1+2 mosaic; cross|Tactility bridges gaps|

---

## Universal Visual Judgment & Distilled Prompts

Applies to **both** Playbook A (posters/key visuals) and Playbook B (Amazon A+). Fix the decision method and quality bar, never one visual template.

1. **Plan first, prompt last**: Determine audience, viewing context, purpose, core emotion, visual evidence, and priority *before* drafting. Never dump raw planning notes into the image-generation prompt.
2. **Content before layout + info-increment test**: Organize ideas by logic before assigning zones. Related facts may share one natural scene instead of one-bullet-one-card boxes. Ask: *"If I remove this group, what can the viewer no longer understand?"* Drop filler.
3. **Abstract design language, never copy inspirational layouts**: From any inspirational/style reference, extract *forms/geometry, overlap/bleed, hierarchy, focal path, lighting/material, type scale, and graphic-text rhythm*. Re-express those techniques with elements native to the new subject, and rebuild the framing skeleton (backdrop, light shapes, plinth) natively instead of reusing it (e.g., wall + diagonal beam + pedestal). If stripping brand and copy leaves a 1:1 layout match on a style reference, it imitates too closely; if the chosen language is unrecognizable, inheritance failed. *(Exception: explicitly requested structural references under B2 exact standard-module reproduction and user-confirmed `design_aplus_layout_guide` / `mossLayout` geometry remain binding.)* **With no reference, never force a default style** (no mandatory waves, warm-beige editorial, or Swiss 6-column grid).
4. **Derive framing & scale from viewing context**: Decide what objects, actions, states, and details must share one frame—and how much clean room copy needs—before picking shot distance and subject scale. Avoid turning every task into a giant-subject + giant-title poster, and respect simplicity when facts are sparse.
5. **Design graphic-text synergy at framing time**: Choose camera angle, visible area, and calm background material/space so text and object read together effortlessly. Keep integrated image-text vs editable layers governed by Benty mode and user intent (`mossLayout` `label="text"` zones stay text-free in B2).
6. **Defeat cloned poses, conveyor-belt monotony, decorative tics & mashups**: Vary camera angle, distance, lighting state, tonal breathing, and human interaction across beats. Prove claims (noise, capacity, modes, textures, ergonomics) with macros, hands-on action, open-lid/cutaway views, or side-by-side state comparisons—not repeated straight-on cutouts beside bare wall copy. Reject **monotonous single-surface seamless conveyor belts** (dragging one uniform tabletop/plank/cloth tone across 6–7 screens with repetitive props/poses and stamped headers). Allow intentional editorial, bento, or light-dark tonal transitions and category-native languages (vibrant playful, high-contrast culinary, crisp editorial color-blocking) rather than forcing every category into one seamless warm-beige serif aesthetic—while keeping export cut-lines safe from mid-text or mid-subject clipping. For A+ pages, pick base ground polarity (light, cream, slate, daylight, or dark) and restrained typographic voice from product evidence (colorway, material, use environment, audience)—dark charcoal and editorial serif are options, not defaults (e.g., geometric/technical sans for hardware/gear, rounded/playful display of restrained weight for consumer/beverage/kids, refined serif only when craft/editorial fits). On multi-section A+ pages (skip on single-frame modules or Brand Story backgrounds), feather tonal shifts within beats rather than flipping at export cuts; vary opener, section-2, and closer structures instead of mechanically defaulting to a left-copy/right-product hero, a multi-cell KPI strip, or a bottom dimension-bracket recap; and avoid back-to-back same-side text/image splits unless scale or structure clearly differs (never 3). Flag repetitive decorative tics (same asterisk/symbol/dash/pill/wave divider stamped on every section) and mismatched visual mashups (raw photos mixed with random vector doodles or fragmented paper cutouts).
7. **Distill the final prompt to 7 high-signal elements**: (1) asset roles (`design reference` vs `subject` vs `brand/copy`), (2) goal & viewing context, (3) immutable subject traits, (4) abstracted reference design language, (5) key scene/action/state details, (6) graphic-text placement & readability, (7) exact verified copy/facts. Cut redundant coordinates, rigid ratios, template names, and long negation lists unless required for exact edits.
8. **Prevent cross-task convergence & guard asset fidelity / physical plausibility**: Never promote one winning composition into a house default. Keep subject identity, geometry, color, and markings faithful; never leak reference products, brands, or text; never invent specs, certifications, ratings, or comparisons. Enforce physical plausibility: vapor, spray, mist bursts, or pour only from an opened or active product (sealed cans, bottles, and lids stay closed; ambient ground haze and surface condensation beads are fine); in photographic or realistic scenes, ground every object with contact and cast shadows matching the key light (no flat 2D sticker backdrops; skip shadow rules for intentionally flat graphic/collage styles); ensure any baked display, readout, or state matches adjacent claims using verified values only (else show the state without numerals); show every claimed part or mechanism visibly when a claim names several; if KPI cells are used, keep uniform value + label formatting; and if dimension brackets are used, anchor them to true outer extremities.
9. **Real-viewing 4-dimension self-check (bounded)**: Inspect the actual rendered image at real viewing size (not the prompt) across **Visual Expressiveness**, **Graphic-Text Synergy**, **Information & Narrative Rhythm** (single-frame focus for posters; non-repetitive value and tonal/scene breathing for multi-beat pages), and **Commercial Usability** (identity, facts, legibility, cut-safe copy/subjects, physical plausibility). On single-frame posters, if generation 1 shows unintended physics defects—vapor/mist from a sealed container, an unshadowed flat 2D backdrop in a photographic or realistic composition (skip for intentionally flat graphic/collage posters), or a copied reference framing skeleton—spend the allowed 1 holistic redo as an edit of generation 1 (plus the authorized product photo when supplied) instead of shipping unrevised. High `seamAudit` is only a technical floor—never reward monotony or pass cloned poses, conveyor-belt flatness, decorative tics, mashups, or unillustrated wall text because `ΔE` is low.

---

## Fallback Visual Grammar

Read this section only on `visual_degraded` or legacy servers without `visualStudy`.

### Anti-Mediocrity Rules

1. **Narrative before layout (14 in-sample cases)**: Order Hero -> proof beats first. Default to **Priority Group A (Seamless `S1–S4`)** unless the user requests modular bands or a modular reference.
2. **No repetitive splits or axial stacks (bidirectional rhythm)**: Judge structure by region count, placement, and relationship—not mirroring, angle shifts, palette swaps, or badges. Reject 3 consecutive equivalent single-product + title splits unless explicitly requested. On 4–5-beat pages, do **not** run 3+ consecutive L/R 2-column zig-zags **and** do **not** run 3+ consecutive centered axially-stacked sections; alternate asymmetric edge-bleeding macro close-ups, offset collages, and architectural dimension brackets with full-width centered borderless 2–3-column photographic/macro rows, centered floating exploded diagrams, or horizontal 2–3-column hairline hero-metric strips (verified specs only). On 4+ screens with multiple grounded proof points, combine at least two distinct evidence-bearing structures with clear scale contrast.
3. **Photographic proof over line icons**: Replace bullet dumps and abstract icon substitutes next to generic photos with direct physical proof suited to the product. For visible physical behaviors, liquid/water modes, material textures, construction details, or craft differences, use macro close-ups, circular photo medallions, or real cutaways—never degrade core selling points into minimalist black line icons (even when `S1` or another reference shows small icons). Reserve minimal line icons strictly for abstract attributes (warranty, voltage, BPA-free) or subtle closing anchors.
4. **Unobstructed Product Prominence**: In Hero, full-product, and lifestyle/lookbook frames, keep the hero product visible, fully in frame, unobstructed, and dominant. Tight crops belong only on detail, macro, and material-proof panels.
5. **Artistic Image-Integrated Typography & Restraint**: **Playbook B1 (Top-Down) default** bakes finished art-directed typography into the complete vertical artwork; replace or refine locally only if legibility or craft fails (never stack duplicate native text over baked text). **Playbook B2 (Bottom-Up)** keeps Turn 1 editable (`0 GEN`) and leaves text zones clean during Turn 2 fills. Reply in the user's chat language, and default on-canvas Amazon A+ copy to crisp, idiomatic English (US/global default), even when the user chats or supplies Chinese notes or structural references; switch canvas language only when another marketplace or copy language is explicitly requested. Preserve verified quantities, units, model identifiers, and proper names when translating. Keep headlines concise, well-proportioned, and light-to-medium editorial weight rather than loud edge-to-edge bold banners so photography leads. Curate selling points instead of dumping full spec lists, box items, or tool names into walls of text; let the photograph prove details.
6. **Seamless Continuous-Canvas Default & Breathing Room**: Generous negative space is flagship commercial design, not wasted space. Give product silhouettes and typography generous side and vertical margins on a unified continuous atmospheric ground (smooth tonal/lighting transitions with zero seamless section boxes). Apply atmospheric/mist feathering, edge-bleeding props, cross-beat straddling or flow guides, borderless floating proof elements, and calm stitching corridors with cut-safe copy.
7. **Zero fabricated facts**: Never invent specs, ratings, clinical percentages, warranties, brand names, or competitor numbers. Render tables/charts only from verified user facts. Keep verified units intact.
8. **Thumbnail memorability, dramatic scale contrast & airiness**: At 25% zoom, vary region geometry and jump focal scale decisively vertically (full product silhouette ↔ oversized edge-bleeding macro texture/part close-up ↔ human/lifestyle scene) while preserving generous whitespace and calm margins across the entire page.
9. **Post-generation review**: After image generation (never in B2 Turn 1 `0 GEN`), audit 25% text-obscured rhythm (rejecting 3+ L/R zig-zags, 3+ centered axial stacks, weak scale jumps, and core physical proofs degraded to line icons) AND visual crowding (oversized type, dense copy, harsh boxed color breaks, cramped edges) plus 100% export cuts (`y=600, 1200...` desktop; `y=450, 900...` mobile) and any Stage 3 band join coordinate (**if refinement ran**). Fix salient defects and crowding—trim copy, reduce type scale, and open whitespace—before delivery.
10. **Product-evidence polarity, structural variety & physical plausibility**: Choose base ground polarity (light, cream, slate, daylight, or dark) and restrained typographic voice from product evidence (colorway, material, use environment, audience)—dark charcoal and editorial serif are options, not defaults, and `S1–S4` are options rather than category mandates. On multi-section pages, feather tonal shifts within beats, never flip at export cuts; vary opener, section-2, and closer structures instead of mechanically defaulting to a left-copy/right-product hero, a multi-cell KPI strip, or a bottom dimension-bracket recap; and avoid back-to-back same-side splits unless scale or structure clearly differs (never 3). Check physical plausibility: no vapor/spray/mist bursts from sealed containers (ambient ground haze and condensation beads are fine); light-consistent 3D contact/cast shadows in photographic or realistic scenes (no flat 2D sticker backdrops; skip for intentionally flat graphic/collage styles); readouts matching claims using verified values only (else omit numerals); all claimed parts/mechanisms visible; uniform value + label KPI cells if used; and dimension brackets spanning true outer extremities if used.

### Selling-Point-to-Layout Grammar Map

| Selling point / beat | Seamless continuous-canvas default | Modular / Benty layer option |
|---|---|---|
| Hero promise | Mist-feathered or straddling hero dissolving into shared ground | `hero_banner` (`970×600`) |
| 3–4 craft or material pillars | Floating circular photo medallions or frosted hairline capsules | `feature_mosaic` (60/40, 3 slots) |
| Ritual / recipe / vertical flow | Dashed guide arrow, vertical pour, or edge-bleeding props | `feature_dual` or sequential beats |
| Structure / dimensions / mechanism | Floating cutaway + architectural brackets or bent leader lines | `feature_split` or custom anatomy plate |
| 3 daily moments / styling | Framed inset triptych keeping outer margins calm | `feature_triptych` |
| 4 daily scenes / hand demos | Soft-feathered vignettes or compact 4-tile macro strip | `scene_grid_2x2` |
| Lineup / colors / sizes | Overlapping swatch fan or staggered podium | `lifestyle_showcase` or `callout_banner` |
| Verified specs / metrics | Borderless hairline native table/chart over shared ground | `spec_table` or `comparison_chart` |
| Closing anchor | Rising foam/mist, tilted dish, or minimal abstract-fact icon row | `callout_banner` (`970×300`) |

### 3A. Priority Group A (Transferable Seamless Language Traits, S1–S4)

Use these as **abstract visual-language strategies**, never rigid prop lists or color mandates:

- **S1. Warm Tabletop Organic Flow & Edge-Bleeding Props** *(Transferable organic/culinary cues)*: Feathered hero dissolving into warm light ground; dynamic action bridging consecutive beats; radial color bloom behind subject without box edges; perimeter props cropped off-edge to preserve center calm.
- **S2. Dark Atmospheric Gradient & Liquid Pour Continuity** *(Transferable dark hardware/beverage cues)*: Continuous dark tonal gradient unified by directional light or motion; hairline borderless spec strips; crisp bent leader callouts tied directly to visible detail; vignetted atmospheric close.
- **S3. Warm-Ivory Editorial Straddle & Floating Medallions** *(Transferable personal-care/tactile cues)*: Light editorial ground broken by a foreground element straddling a soft tinted wash; entering human gesture bridging beats; central subject orbited by isolated macro texture discs.
- **S4. Pure White-Mist Feathered Lifestyle & Floating Diagrams** *(Transferable home/engineering cues)*: Clean bright canvas using soft mist fades to bridge lifestyle scale with crisp measurement brackets, tactile material close-ups, exploded layer diagrams, and compact option fans.

### 3B. Priority Group B (Transferable Proof-Device Library, 1–10)

Extract only the localized **proof mechanism**, **strip its rectangular modular box shell**, and float it borderlessly on your `S1–S4` continuous ground unless modular bands are requested:

1. **Minimalist Industrial Hardware Grid** *(Appliances, Desk Gear)*: Consistent-scale finish lineup paired with asymmetric high-contrast proof block beside tight action crops and tactile close-ups.
2. **Radiant Hero & Clinical Bar Proof** *(Consumables)*: Backlit material mood translated into comparable macro texture columns alongside verified attribute bars (omit unverified claims).
3. **Editorial Glass-Skin & Anatomical Callout** *(Targeted Care)*: Optional subtle oversized accent type behind bottle (subordinate to photo); circular zoom badges paired with zone-anchored leader lines and step visuals.
4. **Swiss Clinical Precision** *(Lab, Precision Tools)*: Deliberate chroma and weight-contrast shifts resetting reading pace, splitting headlines around a centered vertical silhouette (optional restrained accent type).
5. **Athletic Performance & Connected Medallions** *(Sports Gear)*: Dynamic motion paired with a single continuous connector tying multiple product angles together instead of disconnected badges.
6. **Dark Tech Bento & Exploded Port Anatomy** *(Electronics)*: Area weighted strictly by proof importance; aligned callout leaders terminating cleanly on real hardware details.
7. **Exploded Mechanism & Playful Collage** *(Everyday Carry)*: Optional restrained wordmark; mechanical breakdown backed by real in-hand action and tilted lifestyle insets.
8. **Fashion Sneaker Editorial Anatomy & Lookbook** *(Footwear, Apparel)*: Deliberate vertical scale jumps between material macro, silhouette angle split, staggered lineup, and human lookbook frames.
9. **Exploded Ergonomic & 2×2 Hand-Demo Grid** *(Comfort Goods, Bags)*: Structural cutaway backed directly by tactile hand-flex proof (never invent unseen internal layers).
10. **Cozy Bento Mosaic & Macro Feature Ring** *(Home, Loungewear)*: Tactile surface texture framing asymmetric lifestyle-plus-macro collages and calm bridge copy across seams.

### Multi-Angle Photo Allocation

- Assign each provided photo angle to the beat whose claim needs that view (hero angle -> Hero; side/structure -> anatomy proof; macro -> medallion/Bento).
- Pass matching authorized product photos as subject references so silhouette, texture, and logo-free details stay consistent across newly invented camera angles.
- Keep natural lighting integration by default; extract a matted RGBA cutout (`POST /mcp/upload?matting=auto_border&tolerance=10&trim=1`) only when the user needs independent repositioning.
