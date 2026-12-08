# Design Platform

**2026-12-08 — owner authorization and runtime alignment:** [Decision and multidisciplinary delivery contract](docs/engineering/owner-authorization-and-delivery.md). PR #182 merged; 7/7 exact-head and 6/6 applicable main jobs passed, issue #185 closed. #189 aligns verified Node 22.23.5 pins and retains protected CI. No release, spending, visibility change or new native application development authorized by general repository permission.

**2026-12-08 — active security lane:** P0 [issue #185](https://github.com/Rofikali/design-platform/issues/185) preempts vector implementation. Existing [PR #182](https://github.com/Rofikali/design-platform/pull/182) is explicitly re-scoped to `DP-SEC-185` (not governance-exempt), retaining prior governance work and the actual PR number. [Diagnostic run 47987410302](https://github.com/Rofikali/design-platform/actions/runs/47987410302) passed strict audit, frozen install, 287 unit tests and three-browser exports; protected PR and integrated main gates remain mandatory. The generated NOW block supersedes all older checkpoints.

**2026-12-08 continuation:** [DP-SEC-185 remediation runbook](docs/security/dp-sec-185-remediation.md) records the current red strict audit and isolated candidate experiment. [DP-M3-VECTOR specification](docs/product/vector-shape-specification.md) prepares the selected lane without activating product code. Preserve existing merge and release gates; no independent approval or remediation claimed.

**2026-12-03 — Harness-driven continuation adoption:** Owner requests Language Platform methodology transfer. Reconciled #178 merged at `5ff1cd427a0d9126d5f9e0c1c6c51d07d1d5795e`, exact head `7b238e2dc828667455350349e4534ee625c42e59`; [CI](https://github.com/Rofikali/design-platform/actions/runs/45555350746), [cross-browser](https://github.com/Rofikali/design-platform/actions/runs/45555350725), [audit](https://github.com/Rofikali/design-platform/actions/runs/45555350700), main CI/audit passed at inspection. Typography closed PARTIAL; bounded vector specification next. Three open dependency PRs #179–181 must be reviewed independently; no dependency merge or advisory remediation inferred. Adopt verified planning/checkpoint/CI-first rules; existing five-PR enforcement remains until a separate reviewed completion-policy migration. No new scheduler, dispatcher, spend, publication or product implementation. Read the scoped harness contract. [Contract](docs/engineering/harness-continuation.md).


**Engineering direction:** [Reuse-first engineering and zero-unapproved-spend policy](docs/engineering/reuse-first-policy.md) governs REUSE-01–10. Native primitives first, proven open-source components next, justified custom code last. Preserve current work and stable feature budgets; no paid or mandatory remote service without explicit owner approval.

> **Current handoff (25 Nov 2026):** All authorized contributors resume live GitHub work across authors. Adopt existing PRs, count all opened PRs toward the stable feature cap, use a persistent branch for bounded commits, and verify exact-head gates before merging. The generated milestone snapshot supersedes older dated checkpoints. No security bypass or release authorization.

> **Autopilot execution recovery (23 Nov 2026):** [outcome-first continuation contract](docs/engineering/autopilot-execution-recovery.md) records precise handoff fields, resume-first implementation, two-no-code escalation, and L1–L7/CISSP/CCIE/Linux/SRE/CA-MBA gates. This is **not** a scheduler or a substitute for current GitHub CI and the task run record.

> **Autopilot policy (2026-11-23):** scoped PRs may be self-reviewed and merged without a human approval after all required CI/security/branch gates. [Policy and docs-sync process](docs/engineering/autopilot-zero-human-review.md) · [importable protection JSON](.github/rulesets/autopilot-main-no-human-review.json). GitHub ruleset import requires a separate Settings action; the earlier browser autosave failure was followed by a reported passing main run; intermittent regression risk still needs evidence-based triage.

A template-driven design editor, built incrementally with security, export fidelity, and operating cost treated as product requirements.

## Current milestone

The current prototype includes:

- A Nuxt/Vue/TypeScript browser editor with text, rectangle, frame, grid, and semantic table document primitives, configurable page dimensions, and page-level PNG/JPEG/WebP background image upload with Cover/Contain fit controls.
- Add/select text, rectangles, frames, and grids; edit text/style and grid structure; bounded directional movement, pointer drag, and resize handles.
- Bounded undo/redo history (up to 50 snapshots).
- Browser-local autosave and restore using localStorage.
- Versioned JSON import/export with a 2 MB input limit and Rust/WASM validation when available; TypeScript validation is the fallback if WASM cannot initialize.
- A typed starter-template catalog and editor picker for Exam Paper (A4) and Shop Banner (landscape) starter documents.
- PNG export rendered from the document model at 2× logical resolution, plus a browser print-dialog workflow for saving PDF with configured physical output dimensions when available.
- A framework-independent Rust document model and validation rules, compiled for native tests and WebAssembly.
- Shared validation fixtures exercised by Rust, TypeScript, direct Chrome/WASM smoke tests, and the production Nuxt editor browser test.
- CI checks for Rust formatting/tests/Clippy, frontend type-check/tests, browser smoke tests, and the production build.
- A Docker-based frontend development path and a multi-stage frontend image.

## Advanced future features (owner roadmap, 22 November 2026)

The existing editor, text/shapes, frames/grids/tables, layers and snapping, page image backgrounds, undo/redo, localStorage, v1–v5 JSON compatibility, PNG and browser print **must keep working**. The [advanced editor feature roadmap](docs/product/advanced-feature-roadmap.md) records proposed typography, vector shapes, guides/rulers, object tools, multi-page exam papers, shop banner studio, local assets, templates, print preflight and optional direct PDF. The [advanced feature acceptance matrix](docs/engineering/advanced-feature-acceptance.md) adds L1–L7 architecture, CISSP/security, Linux/SRE, proportionate networking, CA/MBA and management evidence gates. Proposed does **not** mean implemented or release-approved.

**Source-backed milestone:** DP-M3-IMAGE closed PARTIAL at 5/5 including merged #172. Full editable foreground image objects remain incomplete. The [milestone record](docs/engineering/milestone-record.json) and live GitHub determine the sole active feature; typography is next on this reconciliation branch. No SaaS/backend or unapproved paid deployment is implied.

## Five-attempt feature governance

A feature is one stable user outcome with up to **five opened PR attempts**, counting failed, abandoned, closed and merged PRs. Updates to the same PR consume no extra slot. Each implementation PR must declare its active `Feature-ID` and register the actual GitHub PR number in the [milestone record](docs/engineering/milestone-record.json). [CI](.github/workflows/ci.yml) verifies it, and the seven-section documentation generator keeps the living board consistent. After accepted completion or five PRs, close as DONE/PARTIAL/BLOCKED, record evidence and move to the next independent READY feature. See [the policy](docs/engineering/feature-delivery-policy.md). Security, manual accessibility, physical printing, local Compose and release approvals remain separate gates.

## Current engineering milestone and delivery status

<!-- milestone-sync:start -->
<!-- GENERATED from docs/engineering/milestone-record.json by scripts/sync-milestone-docs.mjs. DO NOT EDIT. -->
### Milestone snapshot (generated: 2026-12-08)

**Reference main:** 89c108543b84eb54ef89f13220620d1982491cbc (dated snapshot; re-check live GitHub before acting).

**NOW:** **DP-BUILD-187-01 — Align supported Node runtime and reproducible build pins** [CI_PENDING]. [PR #189](https://github.com/Rofikali/design-platform/pull/189) [Issue #187](https://github.com/Rofikali/design-platform/issues/187)

**NEXT:** DP-M3-VECTOR-01 [PLANNED]; DP-M3-PRECISION-01 [PLANNED]; DP-SEC-01 [BLOCKED] [Issue #118](https://github.com/Rofikali/design-platform/issues/118); DP-M1-ACC-02 [BLOCKED] [Issue #82](https://github.com/Rofikali/design-platform/issues/82); DP-M1-BG-09 [PLANNED] [Issue #85](https://github.com/Rofikali/design-platform/issues/85)

**Feature budget:** DP-BUILD-187 — 1/5 PRs recorded since 2026-11-21. No sixth PR for the same feature; close it as done/partial with gaps, then advance. Historical table PRs are grandfathered.

**Review gate:** Owner-authorized autopilot may self-review and merge eligible PRs with zero mandatory human approvals after required exact-head/integration CI, security, branch rules and review-thread gates pass. Never present self-review as independent approval. No automatic publishing or deployment.

<!-- milestone-sync:end -->

For detailed CI and status decisions, see [the milestone workflow](docs/engineering/milestone-workflow.md) and [the full work board](next.md). The snapshot above is dated; always verify GitHub before claiming a PR is merged.

## Evidence and feature progression (2026-11-21)

**Historical 2026-11-21 checkpoint:** accessible Layers work was the next feature at that time; current Layers and Alignment have since been closed PARTIAL, and PR #165's resource-guard scope merged. Use the generated NOW block above, not this earlier snapshot, for today's active feature. The [five-PR delivery policy](docs/engineering/feature-delivery-policy.md) records per-feature PR budgets, completed software versus remaining acceptance, and the next lane. The old table iteration loop is closed; manual accessibility and print gates remain open. GitHub CI has run in hosted Ubuntu and includes a production Docker **image build**; this does not establish a user's local Ubuntu/Docker Compose run, physical printer output, manual screen-reader behavior or a production release.

## Current limitations

This is still a prototype, **not production-ready**.

- Frame and grid primitives are now part of the editor model. Grid cells remain visual regions. Schema v5 includes semantic tables with accessible cell-selection/edit controls and bounded row/column insert/delete commands. Automated serialization/history and browser regressions exist; manual screen-reader and physical-print acceptance remain outstanding. The starter templates remain foundations, not complete exam-paper or shop-banner authoring workflows.
- PNG export is implemented from the document model; Chrome CI verifies real 2× PNG downloads and compares both MVP template exports against checked-in SVG visual references with a pixel-difference tolerance. This is a deterministic regression gate for the current Chrome renderer, not proof of cross-browser font parity or user-validated print quality.
- PDF currently uses the browser's print dialog. The user must choose “Save as PDF”; this is not a direct PDF download. Chrome CI checks the Shop Banner print layout scale and generated PDF page box (one 300 × 125 mm page), but visual fidelity and cross-browser behavior remain unverified.
- There is no account system, server-side persistence, cross-device synchronization, billing, or collaboration.
- Schema-v1 through v4 documents migrate to v5 while preserving supported geometry, physical output-size metadata, page background images, frames, and grids. Schema v5 adds a first-class semantic Table variant with a bounded rectangular plain-text cell matrix. The table contract enforces at most 20 rows, 20 columns, 400 cells, 2,000 Unicode code points per cell, and 20,000 Unicode code points per table. Table cell editing and structural commands are now implemented, with bounded validation, canvas preview and SVG/PNG table rendering. Manual accessibility and physical print acceptance are not established. Background uploads are decoded in the browser, checked against 4,096-pixel edge and 16-million-pixel limits, and constrained by the 1 MiB embedded-data limit. PNG export includes the page background. Browser-side checks are usability and data-integrity safeguards, not a server-side trust boundary.
- The real-browser suite covers WASM-backed JSON import/export, rejection safety, adding text/rectangles/frames/grids, text/style editing, directional movement, keyboard-driven width editing, undo/redo, local autosave/restore, pointer drag/resize, page-boundary limits, template creation, actual 2× PNG file integrity/dimensions, pixel-level checks and checked-in SVG reference-image comparisons for both MVP templates, plus one-page PDF geometry. Focus indicators, keyboard activation, named canvas elements/group, labeled form controls, and keyboard-accessible width/height controls have targeted regression checks. Full screen-reader/manual accessibility review, cross-browser export fidelity, and performance gates remain open work. The [manual accessibility audit worksheet](docs/testing/accessibility-manual-audit.md) is prepared but not yet completed.
- Browser-side validation improves feedback and data consistency; it is not an authorization boundary. A future trusted API must validate documents independently.
- Local browser storage is not a backup. Users should download a JSON copy if they need a portable copy.

Do not claim production readiness, performance advantages, or product-market fit without the corresponding evidence.

## Development requirements

- Rust toolchain with `rustfmt` and `clippy`
- Node.js 22.23.5 with Corepack and pnpm 10.11.0
- Chrome/Chromium for the browser tests

## Rust core checks

From the repository root:

```sh
cargo fmt --all -- --check
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
```

## Frontend checks

From the repository root:

```sh
cd web
corepack pnpm install --frozen-lockfile
corepack pnpm run typecheck
corepack pnpm test
corepack pnpm run test:wasm-browser
corepack pnpm run test:editor-browser
corepack pnpm run build
```

The browser tests require Chrome on `PATH` or `CHROME_BIN`. The scripts generate the ignored WASM package as part of the pnpm lifecycle; do not commit generated WASM output. The editor browser test builds and runs the production Nuxt preview rather than relying on a development server.

Open http://localhost:3000 for the local editor when running `corepack pnpm run dev`.

## Docker development

From the repository root:

```sh
docker compose up --build
```

The development image includes the pinned Node.js 22.23.5 and Rust 1.91.0 toolchains, the `wasm32-unknown-unknown` target, and wasm-pack 0.15.0. The Compose command installs frontend dependencies with the committed pnpm lockfile, then `pnpm run dev` invokes the `predev` lifecycle script to build the WASM adapter before starting Nuxt.

Then open http://localhost:3000. The first image build installs the toolchains and can take several minutes; the first container start installs frontend dependencies into a named volume and compiles the Rust/WASM adapter. Subsequent starts reuse the image and named dependency/cache volumes. If frontend dependencies change, recreate the dependency volume deliberately with `docker compose down -v` before starting again. This removes the named volumes, not repository files. Rebuild the image with `docker compose up --build` when the toolchain or Dockerfile changes.

## Architecture direction

- `web/`: UI, interaction state, and browser integration.
- `crates/design-core/`: framework-independent document schema and validation.
- `crates/design-wasm/`: thin WASM adapter for browser-side document validation.
- Later milestones should prove core editor interaction reliability, template workflows, and export fidelity before adding server persistence or expanding template categories.

Read [`next.md`](next.md) for the complete product, engineering, security, operations, free/paid, finance and management roadmap and the current execution queue. For the seven-level engineering model, agent handoff/continuation, CI efficiency, document HLD/LLD, security, release and product strategy, start with the [engineering documentation map](docs/engineering/documentation-map.md). Also read `docs/product/mvp.md`, `docs/architecture/system-overview.md`, `docs/security/threat-model.md`, and `docs/testing/strategy.md` before extending the prototype.

> Dependency maintenance policy (2026-12-08, proposed): GitHub Dependabot npm updates limited to `web/package.json` and `web/pnpm-lock.yaml` may pass the feature identity gate without consuming a product feature slot. All security, compatibility, CI and merge requirements remain mandatory. See issue #118; no release authorization.


**Branch-only native-free static diagnostic (2026-12-08):** see [docs/engineering/native-free-static-diagnostic-2026-12-08.md](docs/engineering/native-free-static-diagnostic-2026-12-08.md). Exact-base experiment, TypeScript-only validation, frozen scripts-disabled install, full adapted real editor smoke on static output. Pending CI; no canonical changes, native build, WASM parity, paid services or release authorization. Do not merge this branch as-is; preserve existing required checks.


**Native-free diagnostic follow-up:** First exact-head diagnostic 86dd660b5ad8364a2dd07a8311635eab7c8dda7d passed in run 47998922302/job 147248984743: 26/26 files, 287/287 unit tests, Nuxt typecheck, static generation, full Chromium editor regression; zero differing pixels on both 2400×1000 shop-banner and 1588×2246 exam-paper references; 300×125 mm PDF geometry; v8, history and persistence checks passed. No generated design WASM or native build invoked. This is diagnostic evidence only. Three-browser static export and multilingual roundtrip now prepared on this isolated branch; new-head CI pending. See docs/engineering/native-free-static-diagnostic-2026-12-08.md and issue #190. Do not merge as-is.


**Native-free static diagnostic:** Exact cross-browser diagnostic ea4f8db153c8b3cfb81534e0d8eb9c4874a278ca passed run 47999319650/job 147250286454: 287/287 tests, 26/26 files; full Chromium editor regression; six template PNG exports and three multilingual v8 JSON/PNG scenarios passed across Chromium, Firefox and WebKit, all with local-only HTTP requests in the tested scenarios. PNG sizes (bytes) banner/exam: Chromium 101623/109630, Firefox 61210/49327, WebKit 57695/49515. Visible ink and exact text/style/layout roundtrip do not establish linguistic/glyph accuracy. No generated design WASM or native compile. Exact artifact inventory and actual dependency report added; new CI pending. See docs/engineering/native-free-static-diagnostic-2026-12-08.md and #190. No release, native compilation or production merge.


**Native-free static diagnostic CI recovery:** Exact diagnostic eb34d2c2b5bef1d5fd2451ee39286faab3c0f1e2 failed in run 47999897003/job 147252208363: frozen install and Nuxt typecheck passed, 287 Vitest application tests passed, all three Node tests emitted passing TAP, but Vitest also discovered the Node test file and failed with 'No test suite found'. Browser/static/audit steps skipped. Root cause is overlapping filename-based discovery. Rename unchanged Node test file to native-free-static-evidence.check.mjs and run it explicitly in a separate early Node step before Vitest. Preserve all assertions; no Vitest exclusions or security threshold changes. Fresh exact-head CI pending. Prior cross-browser evidence remains historical; no release approval.


**Native-free static diagnostic:** Exact recovery 3a8506cc003d8653c3586e7c0da1526663498d62 passed run 48000146118/job 147253007199: 287 application tests, three Node tests, full static/browser suite. Actual static inventory 15 files, 296815 bytes, largest 197651 bytes, zero maps, tree digest 0476c0d856f3ab9fa948970c11bb488f0d815bb81785e2b6f4a83e55bc5a370a, lock c7cd803cb15f8e32f33ccaebc5b92bb15d687038bfeab1a1d8527ebdfda18a92. Audit 2 low/5 moderate/0 high/0 critical; publication threshold blocked. Targeted isolated node-forge and compatible minimatch experiment prepared; generated lock and new CI pending. See diagnostic engineering specification and #190/#186. No production adoption or release authority.


**Native-free dependency diagnostic recovery:** Exact diagnostic 163fbf8fc69567edc5601ab0bcd544ed9562a29f failed in run 48002849382/job 147261892800 after successful frozen candidate install. Registry returned stable compatible minimatch 10.2.6 only as highest eligible version; no override change. Temporary node-forge 1.4.4 candidate manifest ec04dffc2215d9534f20dacbbf5317f53ea1ee12ab55b79088d16cc4636a0790 and generated lock 99afc7f2c1e3a14138800d4c4485edad77b6b712f850ec442be15f100266a2db. Artifact script introduced duplicate const rows in main, preventing module parsing; later app/browser/audit and artifact upload skipped. Separate asset/advisory bindings; extract and regression-test sanitized advisory records with malformed input refusal and exact permitted fields. Run syntax and both Node suites before dependency resolution to avoid wasted runner time. Preserve thresholds and existing app/browser assertions. Fresh CI pending; no remediation or production approval inferred.


**Native-free security diagnostic:** Verified exact head 63351e1c5d882dca1421fd93af1e6ad423f8e58b in run 48003194082/job 147263025173: six Node checks, 287 app tests and all browser/artifact stages passed. Generated candidate lock 99afc7f2c1e3a14138800d4c4485edad77b6b712f850ec442be15f100266a2db, artifact 16141078912. Node-forge 1.4.4 removed five reported findings (7→2; both remaining moderate minimatch GHSA-g3hv-75wg-m249 and GHSA-c859-jr93-m5j4). Compatible registry 10.x remains 10.2.6. Static output 15 files/296815 bytes; digest 63fc28eda208ebd044722bc6ad2a303167c800b8ce0e3872e237e688366fc0ce. Publication still blocked. Scoped minimatch 11.0.10 major compatibility experiment prepared with actual parent API probe; CI pending. Not production approval, no native compilation or deployment. See #190/#186 and diagnostic specification.


**Native-free minimatch diagnostic recovery:** Exact head ffbc0ac66783e6374048a17ecbbe9a3f46f31b82 failed run 48003893224/job 147265341830 after candidate frozen installation. Manifest 28f59101587e3ae58e4d6963c1f10091f71b422cbb654eb89bb52f98a34032f8, generated lock 385f9a768a33459a72a5561bb5520f357f31ee76648237b5492d491a17ab641a. Parent probe reached TypeError: ReaddirGlob is not a constructor; later tests/audit skipped. Upstream documented factory usage (https://www.npmjs.com/package/readdir-glob) calls readdirGlob(root, options) without new. Correct only invocation, retain match/hidden-file assertions, check emitter API, explicit expected resolved version, and run identical fixture against original 10.2.6 before candidate 11.0.10. A failed baseline indicates a probe defect; a failed candidate after passing baseline requires compatibility investigation. No automatic inference of incompatibility or remediation. Preserve scoped major override experiment only; original manifests/lock unchanged. New CI pending.


**Native-free security diagnostic:** Exact diagnostic a7f57ff9cf7f90369d17d02ea09217f711403735 passed run 48004307075/job 147266714722: 7 Node checks, 287 app tests, full static/three-browser suite, both parent fixtures 2 matches on minimatch 10.2.6 and 11.0.10, generated lock 385f9a768a33459a72a5561bb5520f357f31ee76648237b5492d491a17ab641a, manifest 28f59101587e3ae58e4d6963c1f10091f71b422cbb654eb89bb52f98a34032f8, artifact 16143265398; actual audit zero all severities, moderate threshold not blocked at observation. Output 15 files/296815 bytes, tree digest 2ada526fb85c0fc1fccfbd1d1e1d0fdf7ed77c39fddf4c7d9b74e1ff5d522fb7. Both major overrides remain bounded compatibility risks, not production clearance. Next enforced CSP and static headers experiment implemented on isolated branch; exact generated HTML hashes, existing browser suite and explicit negative checks; CI pending. No production changes or deployment. See diagnostic specification and issue #190.


**Native-free CSP diagnostic recovery:** Exact head 66ba0e7fe084b6339dcac4d53c5b92988e9f912b run 48004953856/job 147268828092 failed cross-browser CSP stage after passing dependency probes, typecheck/tests and full Chromium editor regression under enforced headers. Chromium negative inline/external-fetch probes, both PNG templates and multilingual export passed. Firefox initial positive policy page reported effective default-src only; WebKit and final audit/header artifact steps skipped. The blocked resource is unknown; no CSP directive relaxed. Extend bounded sanitized event metadata (effective/violated directive, blocked resource category or safe same-origin path, source category, position, disposition/status) and link rel/as/path inventory only on failure; no source snippets, query/fragment or external hostnames. Fail on missing/overflow observer and check positive page before reload so prior violations cannot be discarded. Negative probes still require actual matching enforced CSP signals and no network attempt. New CI pending; diagnose actual blocked resource before any policy change. Prior zero-advisory candidate remains historical, not refreshed by failed run.


**Native-free CSP corrective experiment:** Exact diagnostic aa8511b24d030ba35974ebbc4ecadda2d0d7a235 run 48005500587/job 147270639330 failed Firefox initial policy page after passing Chromium full editor, negative CSP probes and three Chromium exports. Structured event: effective/violated default-src, blocked same-origin:/_nuxt/DSnLRg1y.js, source same-origin:/_nuxt/EvOg-6zp.js line 7 column 82763, disposition enforce/status 200. Matching live link rel=prefetch as=script; required modulepreload links separate. Nuxt documents build-manifest customization and deferred prefetch hints (https://github.com/nuxt/nuxt/discussions/22823 ; https://github.com/nuxt/nuxt/blob/main/docs/3.guide/6.going-further/1.experimental-features.md); MDN notes prefetch-src fallback and deprecated/nonstandard status (https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/prefetch-src). Hypothesis: disable speculative manifest prefetch rather than relaxing default-src. Branch-only Nuxt build:manifest sets prefetch=false without changing preload or import edges; count entries, assert generated HTML and nested inert templates contain no prefetch links, and assert no live prefetch on positive browser pages. No new dependency, CSP relaxation, browser exclusions or dropped tests. Required dynamic imports still exercised by existing v7/v8 export regressions. Possible cold-load latency trade-off not measured; exact Nuxt 4.7.1 hook behavior must be verified by CI, not assumed. New CI pending. Prior zero-advisory candidate remains historical; final audit not reached on failed run.


**Native-free diagnostic:** Verified exact CSP diagnostic 8ee52a366f9e4db2c7b1773f11927620526a3ba0 run 48006045641/job 147272391158: 9 Node checks, 287 app tests, full editor and Chromium/Firefox/WebKit CSP negative/positive export tests; zero reported production JS advisories, candidate lock 385f9a768a33459a72a5561bb5520f357f31ee76648237b5492d491a17ab641a; 15 files/296704 bytes, tree a9d0cc132beb80d40a643dd4c0803d4db96ed972e2841f17f2538d7ac4aedd99; 3 HTML files, 2 inline hashes, detached header SHA eb75452291dcc56c2b490995d8381d26d084fcd61d3c5d790ea7dcd5893dbc85, artifact 16142504516. Provider enforcement and major overrides still require review. Default-off local autosave, explicit enable/pause/delete and browser regression prepared; new exact-head CI pending. See diagnostic specification and #190. No production authorization.


**Native-free diagnostic:** Verified exact privacy diagnostic ce16c3df1eb646e484bf4850d146f12485b0d787 run 48006697700/job 147274558485: 9 Node checks, 290 app tests, full Chromium default-off/legacy preservation/deletion/restore/pause regression, all three browser CSP and export suites; actual audit zero at observation. Static artifact 15 files/299738 bytes, largest 197659, zero maps, tree 2d8fa542272ee52babb3710b1e82ec80739b32efd03ad93fab72315fa6f59758, lock 385f9a768a33459a72a5561bb5520f357f31ee76648237b5492d491a17ab641a, 3 HTML/2 script hashes, detached headers SHA 326c806a23e7659c76256dcf54bbc40109379c5dca7d96f9d66295c4e2f12cd6, artifact 16143813297. Real three-engine two-tab privacy regression and accurate import notices added; new-head CI pending. No production clearance; see diagnostic specification and #190.


**Exact candidate lock recovery:** Independent read-only recovery branch from verified cross-tab diagnostic eb13a6771e077cb37909afce81fc3d147b149d34. Exact run 48007266785/job 147276389708 retained candidate config artifact 16143667344 with candidate lock 385f9a768a33459a72a5561bb5520f357f31ee76648237b5492d491a17ab641a, manifest 28f59101587e3ae58e4d6963c1f10091f71b422cbb654eb89bb52f98a34032f8, detached headers 9b73a6a05e6e63749da9971f01c75728aa729042f6359f7365de0a1a19ef4b19. Use pinned download-artifact v4.3.0 with read-only actions/contents permissions, exact run/artifact, verify all three hashes, baseline lock and manifest projection, emit bounded public lock diff only (not full archive or arbitrary paths). No package resolution, installation, app rebuild, native toolchain, write token or deployment. Goal: allow reviewed exact bytes to be committed to diagnostic branch for frozen-only installation without trusting reconstruction. Capture workflow pending; no candidate source adoption until exact hash is independently checked. Separate branch avoids disturbing current named build run 48007888776. No production promotion.
