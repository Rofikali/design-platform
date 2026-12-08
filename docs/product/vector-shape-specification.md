# DP-M3-VECTOR-01 — bounded vector shape library

Status: PROPOSED specification (2026-12-08). Canonical feature identity DP-M3-VECTOR; initially selected after typography PARTIAL, now planned behind P0 security #185. No implementation, new schema activation or release authorized by this document. Security #185 and #182 integration remain unresolved.

## User outcome and scope

Teachers and shop operators can add, select, move, resize, reorder, recolor and export simple vector shapes with the same keyboard, history and save/reopen behavior as existing editor elements. Start with ellipse, triangle and rounded rectangle; then add line, arrow, fixed five-point star and bounded regular polygons only when geometry and exports are demonstrably equivalent. Preserve existing rectangles, frames, tables, grids, text, backgrounds and templates. Exclude arbitrary SVG/path import, user-supplied markup, remote assets, animation, grouping, rotation and new paid dependencies.

## Observed architecture and proposed wire contract

At main 5ff1cd427a0d9126d5f9e0c1c6c51d07d1d5795e, web/utils/document.ts exports the five-member DesignElement union and v5 wire schema; editor-typography-document.ts serializes legacy defaults to v5, styles to v7 and layouts to v8. v6 is staged foreground raster, not an accepted editor import. document-validation.ts keeps separate version-aware WASM/TS normalization and propagates validation failures. design-export.ts already validates typed text style/layout bindings. Do not change these contracts silently.

Propose a versioned v9 typed vector kind after a schema ADR and Rust/TS parity review; do not reinterpret v5/v7/v8 or enable v6. Preserve old byte-equivalent output for documents without new shapes wherever existing serialization guarantees it. v9 must preserve v8 style/layout bindings, page/output metadata and stable element order; v9 migration/normalization must not strip unknown data silently. Reject unsupported versions and unexpected fields; no dummy rectangle substitution or lossy downgrade.

Candidate shape kinds: ellipse, triangle, rounded_rect, line, arrow, star, regular_polygon. Shared finite x/y/width/height, unique bounded ID, existing hexadecimal fill/stroke validation, stroke width 0–100 subject to geometry and visibility. For rounded rectangles, clamp corner radius by explicit validated bound of half the smaller dimension; for regular polygons accept integer sides 3–12; fixed five-point star has ten alternating vertices. Derive shape points from normalized geometry, not imported SVG/path strings. First slice uses existing page/element limits (1,000 elements, 2 MB encoded document, 10,000 max page dimension, 25,000,000 max page area); verify exact element geometry constraints against existing parser and editor before freezing v9. Stroke clipping and degenerate line/arrow semantics require explicit tests. No arbitrary transform matrices, CSS URLs, foreignObject, scripts, event handlers or external references.

## Implementation seams and invariants

1. Specify finite geometry and deterministic renderer-neutral primitive descriptions; prefer native SVG and Canvas 2D, no general scene-engine dependency. Use one geometry computation for preview and export, not divergent hardcoded paths. Keep rendering O(elements × bounded vertices).
2. Add versioned validation and fixtures in web/utils/document.ts and adjacent versioned modules, crates/design-core and crates/design-wasm as needed under existing repo policy. WASM failure fallback only on module unavailability, never validation rejection. The owner has expressed interest in browser-only WASM without new Rust/C development elsewhere; preserve current repository boundary and do not initiate a native-engine rewrite; an explicit architecture migration is separate.
3. Extend existing editor commands, accessibility labels, keyboard controls, history/autosave and renderers incrementally. Retain unique selection IDs, z-order, bounded 50-entry history, no-op behavior on invalid edits and redo invalidation on actual changes. Ensure input focus and shape labels are usable without pointer.
4. Test native SVG preview, Canvas PNG export at established 2x scale and browser print geometry; verify no selection/guide overlays in output. PNG and print must reflect matching fill, outline, proportions and clipping. Existing old fixture output remains unchanged.

## Acceptance matrix (all NOT RUN)

- Unit/property boundaries: each shape valid min/max; reject NaN/Infinity, negative or out-of-bounds geometry, invalid color, invalid side counts, duplicate IDs and unknown shape names. Test deterministic points and immutability.
- TS/Rust/WASM validation: same shared fixtures and rejection semantics; old v1–v5/v7/v8 imports; v6/unknown rejection; exact v9 roundtrip including mixed multilingual text and shapes.
- Editor/browser: add/select/keyboard/drag/resize/layer; undo/redo; autosave reload; actual JSON download/import; invalid imports preserve existing document; default legacy templates.
- Export: render actual PNG, assert representative interior/outline/exterior pixels and dimensions; compare SVG/Canvas geometry and Chrome print/PDF physical page box; cross-browser Chrome/Firefox/WebKit. Manual screen reader #82 and physical printer #85 remain distinct.
- Security: typed values only, no unsafe SVG/remote request, preserve CSP and strict audit. SRE: reproducible pinned build, no network services. CA/MBA: zero new approved spend, validate teacher/shop usefulness before expanding scope. No claims of certification or performance without measurements.

## Delivery and rollback

Use stable feature ID, current five-PR cap and generated ledger, register actual feature PR number. First implementation is a bounded ellipse/triangle/rounded-rectangle vertical slice, with explicit non-goals and evidence. Do not start product PR before protected security PR and integrated main evidence are reconciled. Revert unmerged code as needed; after schema activation do not abandon saved v9 documents without a non-destructive migration/rollback plan. This proposed specification may change after measured evidence, not after arbitrary renaming.
