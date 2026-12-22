# Amazon A+ In-Sample Case Patterns & Selling-Point Layout Grammar

Use this reference whenever designing a new Amazon A+ page (Top-Down Playbook B1) or planning a layout-first composition (Bottom-Up Playbook B2). These patterns distill 10 curated **in-sample cases** (Amazon Standard `970px` and Premium-inspired editorial reference structures) into reusable, brand-agnostic design grammars. **Always plan the selling-point narrative logic first, then mix structural moves flexibly across all 10 in-sample cases—never copy only one similar-category case or repeat generic rows.**

---

## 0. Mandatory Pre-Design Step: Narrative & Selling-Point Sequence Plan

Before selecting any module template or writing any image prompt, outline the **entire page's content expression logic** in order:

1. **Gather Grounded Product Truth**: Use whatever photos, selling points, brand name, target audience, or verified specs the user provides. When the user supplies only product photo(s) with minimal text, inspect the photo(s) closely to extract genuine visible product features (materials, construction, controls, finish, ergonomics, everyday use cases) without fabricating unverified metrics, ratings, or brand names.
2. **Screen 1 — High-Impact Visual Hook (Hero)**: Use a large-format, uncluttered Hero composition to capture immediate shopper attention and establish product silhouette, material, and core promise at a glance.
3. **Screens 2..N — Selling-Point-Driven Layout Selection (Mix Flexibly Across All 10 In-Sample Cases)**: Decide the right page length for the product's story (typically 3–5 screens for Standard A+ `970px`, or up to 7 screens for Premium A+ `1464px`), order the selling points into a coherent persuasion arc, and choose each screen's visual grammar strictly by **how that specific selling point is best proven visually**—never copying just one similar product category and never forcing the same fixed template onto every product:
   - *Internal engineering / multi-layer build / functional mechanism* → exploded or cutaway structural diagram, or comprehensive multi-callout hero visual.
   - *Multi-scenario versatility / multi-angle proof / daily routines* → 2×2 four-perspective matrix, 3-column editorial triptych, or paired occasion scenes.
   - *Tactile craft / materials / key component details* → asymmetric 60/40 Bento Mosaic, macro zoom medallions, or clean dual-angle split.
   - *Verified performance / technical specs (ONLY when provided by the user)* → clean spec table, comparison chart, or bold stat callout.
4. **Input-Side Style & Typography Bible + Exact Copy Lock + Pre-Generation Prompt Audit**: Before invoking any image model, lock one shared **Style & Typography Bible** (font pairing, casing, ink colors, `≥ 8%` safe margins, lighting/color grade, realism) **plus exact per-screen copy** (headlines, subheads, callouts, verified numbers/units) AND run a holistic **Pre-Generation Prompt Audit** across all drafted module/sub-panel prompts to verify: (a) finished-artwork copy completeness & typography/style unity (in Top-Down B1, include finished copy directly in the Master—no `no text` blank bands unless editable/unbaked text is requested), (b) structural rhythm per §1 Rule #2 (rejecting 3 consecutive equivalent single-product + title splits), (c) **rich scene/angle/pose diversity** (explicitly differentiating camera distance, angle, action, surface/setting, and light across sibling panels so 3-column triptychs and 2×2 grids never look copy-pasted), and (d) unobstructed product prominence on full-product/scene frames (while detail panels may isolate visible features) with zero fabricated specs. For multi-screen Top-Down pages, generate a single full-page **finished** Master Sheet WITH integrated typography first—directly at target vertical ratio if supported, or via a **borderless `9:16` pillarboxed Master Sheet** (pure `#FFFFFF` left/right side margins, zero white divider lines between modules)—review at 25% zoom, crop per-module references, and refine each module at high resolution using three authoritative sources (`ref_mod_i` for style/layout + original product photo(s) for hardware truth + exact locked copy to re-render crisp text without copying malformed glyphs).

---

## 1. Anti-Mediocrity Rules (Hard Quality Gates)

Before generating images or committing an A+ layout, verify all applicable rules below (Rules #1–#8 apply to both Top-Down and Bottom-Up planning; Rule #9 applies only once images have been generated—never trigger image generation during Bottom-Up Turn 1 `0 GEN`):

1. **Narrative logic before layout**: Lock the ordered selling-point sequence (Hero hook → subsequent proof beats) and match each beat to its strongest visual grammar across the 10 in-sample cases before generating visuals.
2. **No repetitive horizontal split stacks (Authoritative Structural Definition)**: Judge structure by the **number, placement, and relationship of meaningful visual regions**. Mirroring a product/title split, changing camera angle, setting, action, or palette, or adding decorative badges does **not** create a new structure.
   - **Hard failure condition**: Unless explicitly requested by the user, **reject 3 consecutive equivalent single-product + title splits** (applies equally to 3-screen, 5-screen, and 7-screen pages).
   - **Conditional design goal**: For 4+ screens with multiple grounded proof points, aim for at least two distinct evidence-bearing structures (e.g., asymmetric Bento/macro proof, leader-line/exploded anatomy, 3-column triptych, 2×2 matrix, full-bleed macro, scale contrast, or cross-region composition). The 10 in-sample cases are a design vocabulary, **not** a closed template list—never invent features or force cluttered grids just to meet a count.
3. **Every selling point must have a spatial layout expression**: Do not dump bullet paragraphs next to generic product photos. Pick the visual structure that *physically demonstrates* each claim—tailored to the actual product category (not a cookie-cutter formula).
4. **Unobstructed Product Prominence (Full-Product Frames vs. Intentional Detail Panels)**: In Hero, full-product, lifestyle, and lookbook frames, keep the **hero product clearly visible, fully in frame, unobstructed, and visually dominant**—never allow people's limbs or clothing, foreground props, furniture edges, heavy shadows, decorative badges, or accidental edge crops to hide the product. **Detail, macro, and material-proof panels** may intentionally zoom or crop tightly onto genuine visible components and textures (e.g., gauge, handle, stitching, sole tread) to prove craftsmanship.
5. **Artistic Image-Integrated Typography (B1 Default) vs. Native Editable Text (B2 & Exceptions)**:
   - **Playbook B1 (Top-Down) default**: Generate finished art-directed typography directly inside the Stage 1 Master Sheet and preserve/sharpen it in Stage 3 refinements from the exact locked copy (do **not** prompt `no text` or leave blank copy bands unless the user explicitly asks for editable/unbaked text). **Do NOT force-split clean, accurate image-text into editable text layers**—keep finished screens as individually selectable layers for AI/manual refinement and split/rebuild editable text only on demand for the specific screen being edited (or locally on a dense/tiny/CJK text block that still fails legibility after retry, checking hosted font coverage and never duplicating baked text). Use native `table`/`chart` directly for verified spec tables and comparison charts. Keep natural lighting/product integration intact by default instead of forcing pasted cutout stickers unless independent product swapping is requested.
   - **Playbook B2 (Bottom-Up)**: Strictly `0 GEN` editable wireframe in Turn 1; Turn 2 slot fills leave clean native text zones unbaked per the confirmed layout guide.
6. **Full-bleed editorial unity**: Avoid flat solid boxes with pasted UI cards or uniform rounded-card walls (purposeful editorial macro texture boxes or framed collages integrated into an authored grid remain valid). Maintain unified lighting direction, surface materials, and palette continuity across all screens so the vertical scroll reads as one authored campaign.
7. **Zero fabricated facts**: Never invent clinical percentages, ratings, certifications, dimensions, wattage, warranties, brand names, or competitor comparisons. Use stat callouts, bar proofs, or spec tables **only** when the user provides verified numbers.
8. **Thumbnail memorability**: Zoomed out to 25%, the full vertical A+ page must show clear rhythmic variation in region geometry across screens rather than a monotone stack of identical horizontal bars.
9. **Proactive Post-Generation Visual Review & Regeneration (Applies After Images Are Generated)**: Never blindly ship raw generated images. On Top-Down runs, inspect **both Stage 1 and the final assembled picks** together at 25% thumbnail zoom and full detail; on Bottom-Up Turn 2 (post-confirmation slot fill), inspect the filled slots against the confirmed layout. Check for salient defects—violating Rule #2's structural condition, typography style drift or typos, cross-module lighting/style mismatch, **homogenized/repetitive sibling panels**, product occlusion, aesthetic or camera-angle weakness, or image-gen artifacts/warping—and **proactively regenerate** defective visuals before handing off to the user. (Never run image generation in Bottom-Up Turn 1 `0 GEN`.)

---

## 2. Selling-Point-to-Layout Grammar Map

Match each selling point or narrative beat to the strongest Amazon A+ visual grammar. *(In Playbook B1 Top-Down, negative space and caption zones carry finished art-directed in-image typography by default; in Playbook B2 Bottom-Up, those same zones remain clean for native editable text layers.)*

| Selling Point / Narrative Beat | High-Craft A+ Layout Grammar | Benty Module / Layer Strategy |
|---|---|---|
| **Core brand promise & first impression** | Full-bleed lifestyle Hero with strong headline-to-subtitle contrast, or floating angled product over luminous backdrop | `hero_banner` (`970×600`) with dedicated top or side negative space |
| **3 core craft / material / feature pillars** | **60/40 Asymmetric Bento Mosaic**: dominant 60% hero detail left + two stacked 40% macro tiles right with crisp hairline gutters | `feature_mosaic` (`970×600`, 3 full-bleed slots + clean caption zones) |
| **Dual-angle product proof** (e.g., front vs. back; exterior vs. base/ports) | **Diagonal / Split Dual-Angle Anatomy**: two complementary product angles sharing one clean canvas with opposing callouts | `feature_dual` or full-bleed dual-angle visual |
| **Internal structure / cushioning / multi-layer build** | **Exploded Layer Stack or Macro Callout Anatomy**: isolated product/exploded layers centered with thin leader lines or translucent macro ring pointing directly to the feature | `feature_split` or custom anatomy plate + independent transparent product cutout + vector leader lines & text labels |
| **Multi-outfit / styling versatility / 3 key ingredients** | **3-Column Full-Bleed Triptych**: three edge-to-edge vertical panels (`Look 01 | Look 02 | Look 03` or `Ingredient A | B | C`) | `feature_triptych` (`970×600`, 3 vertical full-bleed columns) |
| **4 daily scenarios / use cases / hand-interaction proofs** | **2×2 Scene Capsule Matrix** (full-bleed scenes with crisp pill badges) OR **2×2 Clean Studio Interaction Grid** (tactile bend/fold/pack/grip demos) | `scene_grid_2x2` (`970×600`, 4 full-bleed quadrants + floating capsule pills) |
| **Multi-angle or colorway lineup** | **Staggered Studio Podium Lineup**: multi-angle or multi-variant product display across one clean panoramic stage | `lifestyle_showcase` or `callout_banner` (`970×600` / `970×300`) |
| **Verified performance / clinical / spec numbers** | **Giant Stat Triptych**, **6-Cell Dark Tech Bento**, **Horizontal Clinical Bar Proof**, or **Native Spec Table** (ONLY with verified user metrics) | `spec_table`, `comparison_chart`, or structured typography over clean plate |
| **Compact brand closing / trust callout** | **Panoramic Accent Strip (`970×300`)**: tactile surface backdrop + independent product cutout on open side + concise closing headline | `callout_banner` (`970×300`) |

---

## 3. Ten In-Sample Case Archetypes (Cross-Category Reference Library)

Study the product's selling-point narrative first, then compose an original **Narrative & Module Plan** by mixing compatible structural moves flexibly across these 10 curated **in-sample cases** (do **not** limit yourself to a single similar-category case, and never copy an in-sample case verbatim or include third-party marks). Remember that **visual storytelling sections on the continuous `970 × H` canvas do NOT need to lock to fixed `600px`/`300px` heights**—Amazon A+ displays stacked `970×600`/`970×300` slices seamlessly as one continuous vertical image, so compose variable-height visual sections freely during design and enforce fixed `970×600`/`970×300` slicing strictly at export time (`design_export_modules`), keeping small text clear of export cut lines:

1. **Minimalist Industrial Hardware Grid** *(Coffee, Appliances, Desk Gear)*
   - *Rhythm*: Color/model lineup strip → 60/40 dark architectural block + stacked 2-up comparison → 65/35 warm counter scene + dark vertical spec sidebar → clean white feature list + top-down hardware dial cutout → dramatic chiaroscuro lifestyle closer.
   - *Visual DNA*: Deep matte charcoal + crisp white + natural wood/stone contrast; ultra-clean geometric sans; zero decorative clutter.
2. **Radiant Hero & Clinical Bar Proof** *(Glow/Hydration Skincare, Consumables)*
   - *Rhythm*: Luminous full-bleed trophy Hero → dynamic tilted floating hero bottle + left `+` benefit checklist → portrait + horizontal progress-bar proof (verified data only) → 3-column edge-to-edge macro texture triptych → routine lineup with vertical accent ribbon → numbered 2-step routine closer.
   - *Visual DNA*: Warm luminous product-derived hue; macro liquid/texture photography; crisp high-contrast dark ink over luminous fields.
3. **Editorial Glass-Skin & Anatomical Callout** *(Beauty, Targeted Care)*
   - *Rhythm*: Giant background typography Hero behind floating product → circular ingredient zoom badges (left) + angled hero packshot (right) → 2×2 Before/After evidence grid + directional stat arrows → anatomical target-zone callout (arrows anchored directly to zones) → ingredient macro deep-dive → 3-step usage guide.
   - *Visual DNA*: Soft tinted alabaster ground, macro translucent droplets, delicate thin leader lines, high editorial airiness.
4. **Swiss Clinical Precision** *(Dermatological, Lab, Precision Tools)*
   - *Rhythm*: Bold architectural split (solid color block + giant tight-leading sans + specialist portrait) → centered vertical packshot with headline straddling left & right over pure white → full-bleed ingredient macro with oversized display type → giant 3-column metric callout beside bottle → full-bleed texture portrait → 4-column vertical portrait strip + icon safety checklist.
   - *Visual DNA*: Pure white + one clinical accent hue; strong scale jump (display 3× body); crisp rectilinear grid; zero rounded cards.
5. **Athletic Performance & Connected Medallions** *(Running Shoes, Sports Gear)*
   - *Rhythm*: Full-bleed action photo + tilted framed product cutout + crisp right lockup → isolated side-profile silhouette + 3 circular icon pillars → panoramic lifestyle strip → action photo + floating structured "Best For" card → **3 circular zoom medallions connected by a continuous wave ribbon** (top view / cushioning profile / heel base) → atmospheric closing shot.
   - *Visual DNA*: Clean white technical bands alternating with gritty urban/trail action photography; bold athletic accent stripe.
6. **Dark Tech Bento & Exploded Port Anatomy** *(Electronics, Chargers, Audio)*
   - *Rhythm*: Moody executive/desk lifestyle Hero + vertical product pillar → **6-cell asymmetric dark Bento Spec Mosaic** (tall left feature | giant hero watt/spec center | top-right callout | 3–4 compact capability tiles below) → wireframe size-comparison silhouette beside real desk use → X-ray/exploded internal tech flow visual → hardware callout with crisp leader lines pointing to exact ports/screens → minimal dark manifesto.
   - *Visual DNA*: Deep obsidian `#0A0D14` ground, subtle electric accent rim light, razor-sharp technical callout lines, zero generic neon clutter.
7. **Exploded Mechanism & Playful Collage** *(Bottles, Lifestyle Accessories, Everyday Carry)*
   - *Rhythm*: Street lifestyle Hero with bold oversized wordmark → **3-column exploded product anatomy** (detail 1 | wall/body close-up | floating separated mechanism + circular proof badges) → hand-lettered pull-quote over active usage shot → editorial scrapbook collage (large hero photo + 2 slightly tilted inset frames).
   - *Visual DNA*: Vibrant approachable color pops, crisp white technical middle band, candid outdoor lifestyle photography.
8. **Fashion Sneaker Editorial Anatomy & Lookbook** *(Footwear, Apparel, Fashion)*
   - *Rhythm*: Full-bleed urban steps Hero with centered editorial headline → **Inset macro texture box (top-left) + floating angled sneaker pair (right)** on airy light ground → **Diagonal-split dual-angle showcase** (side midsole profile left vs. outsole tread macro right) → staggered multi-angle studio podium showcase → **3-column full-bleed street lookbook triptych** → **2×2 daily scene matrix with floating pill badges**.
   - *Visual DNA*: Warm sunlit travertine/stone & airy off-white negative space; strong mix of macro craft, clean silhouette cutouts, and authentic street styling.
9. **Exploded Ergonomic & 2×2 Hand-Demo Grid** *(Comfort Footwear, Bags, Ergonomic Goods)*
   - *Rhythm*: Editorial lifestyle Hero with serif/italic headline in clean upper-left negative space → **3-layer exploded ergonomic stack** centered with horizontal leader lines and minimal line icons → **2×2 clean studio tactile demo grid** (hands demonstrating foldability, packability, stretch, grip) → asymmetric 45/55 paired occasion scenes with top-right pill tags (`Travels`, `Events`).
   - *Visual DNA*: Refined editorial serif + clean neutral sans, soft warm-blush/stone studio tones, high tactile trust.
10. **Cozy Bento Mosaic & Macro Feature Ring** *(Home, Slippers, Loungewear, Textiles)*
    - *Rhythm*: Full-bleed warm lifestyle Hero + stacked two-tone headline → overhead product macro with **translucent circular callout badge placed directly on the key material zone** → **60/40 asymmetric Bento Mosaic** (60% lifestyle left + 2 stacked macro material/traction tiles right) → panoramic multi-colorway sofa lineup → 2-column paired lifestyle scenes with **centered bridge copy** straddling the seam.
    - *Visual DNA*: Warm tactile textures (suede, fleece, linen, stone), clean narrow white gutters separating Bento tiles, cozy natural daylight.

---

## 4. Multi-Angle Product Photo Allocation

When the user supplies multiple product angles (e.g., 3/4 packshot, side profile, top-down, rear/base detail, macro texture, in-use):
- Assign each angle to the screen whose selling point needs that exact view (e.g., hero angle → Hero; structural side/detail → Engineering/Feature Proof; close-up texture → Macro/Bento).
- Pass the matching product angle(s) as explicit subject references to the host image tool so silhouettes, proportions, textures, and logo-free details stay 100% faithful across every screen.
- Keep natural product/lighting integration by default; extract a cleanly matted transparent product cutout (`POST /mcp/upload?matting=auto_border&tolerance=10&trim=1`) when the user asks to swap/reposition the product independently on canvas.
