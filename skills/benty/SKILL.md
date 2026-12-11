---
name: benty
description: "Create and edit layered, editable graphic designs (Posters, Key Visuals, and Amazon A+ 970px E-Commerce Landing Pages) inside the Benty Obsidian Studio Workbench."
---

# Benty Graphic Design Studio

Create and iterate on layered, editable graphic designs backed by Benty's `molly-canvas/1` editable format, Obsidian Darkroom Studio Workbench, and BYOK image services (including Gemini Nano Banana 3).

## Two Core Playbooks on One Workbench

### Playbook A — Poster & Key Visual (`3:4`, `1:1`, `9:16`)
1. **Optional Layout-First (`0 GEN`)**: If the user wants to compose hierarchy/margins/frames before generating any pixels, call `design_create` with `scenario: "poster"`, `layoutFirst: true`, and `aspectRatio: "3:4" | "1:1" | "9:16"` (or `design_layout_blueprint` on an existing artwork). Zero image generation or credits are spent.
2. **Generate Whole Image or Slot**: Call `design_slot_generate` (for blueprint slots) or `design_asset_generate` (with a unique `idempotencyKey`) to generate the visual.
3. **One-Click Layer Decomposition**: Call `design_layer_decompose` to split a flattened generated image into an editable RGBA foreground subject + clean inpainted background plate (primary engine: BYOK Gemini Nano Banana 3) while keeping editable `molly-canvas/1` typography on top.
4. **Banana 3 Flow (Physical Surface Conforming)**: When graphics/typography should conform onto a curved bottle, pouch, or folded surface, call `design_surface_analyze` → `design_surface_bind` → optionally `design_surface_harmonize` (`0.00%` background drift, `成图 / 分屏 / UV` live views).
5. **Drag & Non-Destructive Relight/Refine**: After the user moves a decomposed foreground layer (e.g. shifting a ceramic vase), call `design_composition_refine` to recalculate contact shadows and ambient bounce lighting (`0.00%` outside-halo drift) while keeping every underlying layer intact. If the user drags any layer again, the refine overlay auto-unfreezes back to live editable layers—**never re-decompose**.

### Playbook B — Amazon A+ 970px E-Commerce Landing Page
1. **Layout-First 5-Module Blueprint (`0 GEN`)**: Call `design_create` with `scenario: "aplus"`, `layoutFirst: true` (or `design_layout_blueprint` with `scenario: "aplus"`). This scaffolds a 970px multi-module page with 4 independent image slots (`slot_hero`, `slot_feature_1`, `slot_feature_2`, `slot_lifestyle`) plus native editable `molly-canvas/1` **`chart`** (`slot_chart`) and **`table`** (`slot_table`) modules (`0` image generation).
2. **Per-Slot Generation with `S/L/P` Reference Locks**: Call `design_slot_generate` on a specific `slotId` to iterate that single block independently without regenerating the rest of the page. Active Subject / Lighting / Palette reference chips are injected automatically and recorded as reference lineage.
3. **Batch Fill or Drift-Only Sync**: Call `design_slots_sync` with `mode: "empty"` to fill all empty image slots, or `mode: "drift"` after changing a reference chip so only out-of-sync image blocks regenerate while native `chart` and `table` blocks stay untouched.

### Quick Multi-Direction Exploration (Optional)
- For open-ended briefs where the user wants curated art directions first, call `design_propose_directions` with a unique `idempotencyKey`, then `design_compose_or_revise` with `proposalId` and `chosenDirectionId` to scaffold an initial editable layout before iterating on the Workbench.

## Core Rules & Safety

1. **Discover format & fonts once per session**
   - Call `design_format` (or read `molly://format/molly-canvas-1`) before hand-authoring YAML.
   - For Chinese / CJK copy, call `design_fonts_list` and register a hosted CJK font in `customFonts` using its exact `mediaPath` (platform fonts do not count against artwork asset quotas).

2. **Keep users inside Codex App / Antigravity App**
   - **Built-in side preview panel**: open `embedCanvasUrl` (from `design_create`, `design_get`, or `design_open_canvas`) so the user can drag layers, toggle `版式 0 GEN` / `暗房成图`, circle regions (`@区域N`), and compare versions beside chat.
   - **SEP-1865 MCP Apps hosts**: call `design_open_canvas` (or rely on `_meta.ui.resourceUri` on canvas tools) to render the Obsidian Workbench inline via `ui://benty/canvas`.
   - **CLI / terminal fallback**: share `canvasUrl` for full-screen browser editing.

3. **Add local assets & iterate with CAS safety**
   - Local assets ≤ 16 MiB: use `design_asset_upload_intent` → `PUT` → `design_asset_upload_confirm` (or `design_asset_upload_inline` ≤ 2 MiB in network-restricted sandboxes).
   - For surgical edits, **prefer `design_patch`** (`set`, `insert`, `remove`, `reorder`) with `expectedRevisionId`. When clearing human canvas annotations from `design_get`, pass `clearAnnotationIds` + `expectedNotesEpoch`.
   - On `REVISION_CONFLICT` or `NOTES_EPOCH_CONFLICT`, call `design_get` first and merge cleanly without overwriting human edits.

4. **Visual self-check & delivery**
   - Call `design_render_preview` (and `region` crops for dense copy/tables) before delivering.
   - Call `design_export` (`png` or `jpeg`, `scale: 1 | 2 | 3`) and share the download link along with `artworkId` and `revisionId`.
