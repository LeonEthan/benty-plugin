---
name: benty
description: "Create and edit layered, editable graphic designs (posters, social cards, product visuals, infographics) through Benty MCP tools."
---

# Benty Graphic Design

Create and iterate on editable static graphic designs backed by Benty's `molly-canvas/1` editable format, hosted Bento canvas, and server-side design engine.

## Choosing the Right Path

- **Quick starter layouts / multi-direction scaffolding**:
  1. Call `design_propose_directions` with a unique `idempotencyKey` to inspect curated Benty art directions (deterministic server-side design systems; zero LLM Credits), and ask the user which direction they prefer (unless they asked you to choose).
  2. Call `design_compose_or_revise` with `proposalId`, `chosenDirectionId`, and the brief to scaffold an initial editable layout, then refine it directly with `design_patch` / `design_apply` using your own multimodal reasoning and `design_render_preview`.
- **Direct layout authoring & surgical edits**:
  - Use `design_create`, `design_get`, `design_apply`, and `design_patch` directly. Note: Benty's paid Credits/subscriptions cover **Image Services** (`design_asset_generate`, `design_asset_edit`, and high-res exports), not LLM model calls.

## Core Workflow

1. **Discover format & fonts once per session**
   - Call `design_format` (or read resource `molly://format/molly-canvas-1`) before writing YAML for the first time so every field name, `bounds`, fill object, and element `kind` is exact.
   - If the design includes Chinese / CJK copy, call `design_fonts_list` and register one of the hosted CJK fonts in `customFonts` using its exact `mediaPath` (built-in `Inter` covers Latin only; platform fonts do not count against artwork asset quotas).

2. **Create or read the artwork**
   - New design: call `design_create` with the requested `width`/`height` or `preset` (`square`, `portrait`, `story`, `landscape`, `long`, `poster`).
   - Existing artwork: call `design_get` with `summaryOnly: true` first to inspect element IDs, current `revisionId`, and any `pendingAnnotations` (plus `notesEpoch`) left by the user on the web canvas; fetch full YAML or specific `elementIds` only when needed.

## In-App Drag-and-Drop Canvas

Keep users inside their AI desktop app whenever the host supports embedded previews:

- **Codex App / Antigravity App (built-in side preview panel)**: open the returned `embedCanvasUrl` (from `design_create`, `design_get`, or `design_open_canvas`) inside the app's side preview panel so the user can drag layers, edit text, and pin notes directly beside the chat.
- **SEP-1865 MCP Apps hosts (Antigravity App, ChatGPT, VS Code, and compatible desktop hosts)**: call `design_open_canvas` (or rely on `_meta.ui.resourceUri` on `design_create`, `design_get`, `design_apply`, `design_patch`, and `design_compose_or_revise`) to render the interactive canvas inline.
- **CLI / terminal fallback**: share `canvasUrl` so the user can open the full hosted canvas in their browser.

3. **Add raster assets safely**
   - **Generated / edited images**: call `design_asset_generate` or `design_asset_edit` with a unique `idempotencyKey`. Never blindly retry a failed billed call with a new key; inspect the returned `ledgerState` first.
   - **Local logos / reference photos**:
     - Preferred (≤ 16 MiB, when shell network access is enabled): compute file byte length and SHA-256, call `design_asset_upload_intent`, upload via `curl -X PUT` with the returned `headers`, then call `design_asset_upload_confirm`.
     - Sandboxed fallback (≤ 2 MiB, e.g. Codex default `workspace-write` where shell network is disabled): call `design_asset_upload_inline` with Base64 content.

4. **Author & iterate with CAS safety**
   - Initial layout or full rewrite: optionally pre-check with `design_validate`, then commit with `design_apply` passing `expectedRevisionId`.
   - Local / iterative edits (copy tweaks, repositioning, adding/removing layers, addressing canvas annotations): **prefer `design_patch`** (`set`, `insert`, `remove`, `reorder`, optional `root` updates) instead of resending the entire YAML. When resolving `pendingAnnotations`, pass `clearAnnotationIds` together with `expectedNotesEpoch` from `design_get`.
   - If `design_apply` or `design_patch` returns `REVISION_CONFLICT` or `NOTES_EPOCH_CONFLICT`, the user edited or annotated the canvas in the browser. Call `design_get` to inspect the latest revision and merge cleanly without overwriting human edits.

5. **Visual self-check before delivery**
   - Call `design_render_preview` (which returns the rendered image directly as MCP image content) to inspect hierarchy, alignment, margins, and typography.
   - For small body text, CJK punctuation, or tight badges, call `design_render_preview` again with `region: { x, y, w, h }` to zoom in and verify legibility.

6. **Deliver**
   - Call `design_export` (`png` or `jpeg`, `scale: 1 | 2 | 3` per plan) and share the export link plus artwork `artworkId` and `revisionId` with the user.
