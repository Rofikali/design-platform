# Design Platform

**2026-12-08 — Acceptance-driven delivery policy (effective only after this change merges):** The earlier five-opened-PR ceiling is superseded. All prior PR IDs remain assigned to the original feature, including abandoned and duplicate attempts. The canonical active feature and generated record govern work; reuse existing open PR, document acceptance gaps, exact-head and integration checks, resolve review threads and stop at verified acceptance or a real blocker. No paid service, new C/Rust development, publication or protection relaxation authorized. Older cap language below is historical, not operative.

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

**Reference main:** fd86d91d358f567d3f2060708e4e0a7fd4361c80 (dated snapshot; re-check live GitHub before acting).

**NOW:** **DP-STATIC-190-03 — Static-only CSP enforcement and verification** [CI_PENDING]. [PR #200](https://github.com/Rofikali/design-platform/pull/200) [Issue #190](https://github.com/Rofikali/design-platform/issues/190)

**NEXT:** DP-STATIC-190-04 [PLANNED] [Issue #190](https://github.com/Rofikali/design-platform/issues/190); DP-M3-VECTOR-01 [PLANNED]; DP-M3-PRECISION-01 [PLANNED]; DP-SEC-01 [BLOCKED] [Issue #118](https://github.com/Rofikali/design-platform/issues/118); DP-M1-ACC-02 [BLOCKED] [Issue #82](https://github.com/Rofikali/design-platform/issues/82); DP-M1-BG-09 [PLANNED] [Issue #85](https://github.com/Rofikali/design-platform/issues/85)

**Feature delivery:** DP-STATIC-190 — 7 opened PRs recorded since 2026-11-21. Acceptance-driven; no fixed PR ceiling. Reuse open work, preserve history, stop at verified acceptance or documented blocker. Historical table PRs are grandfathered.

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


## 2026-12-08 — Native-free static production integration lane

Owner authorizes create/read/update/modify/delete, PR creation, documented self-review and eligible merges; existing checks, review threads and branch protection remain mandatory. See [static integration decision](docs/engineering/static-integration-2026-12-08.md) (repository-root path) and #190. No new C/Rust development, deployment or spend; existing required CI may run its native regression jobs until a separately reviewed transition.


**2026-12-08 dependency promotion:** PR #195 recovers the exact verified candidate lock, retains direct pins and adds a scoped minimatch parent regression; see `docs/security/dp-static-190-dependencies.md`. Protected CI pending. No release approval.


**2026-12-08 — Static integration checkpoint:** #195 merged at b0fcdf08; all seven PR and six applicable integrated main jobs passed, JS audit zero known advisories. Count actual opened #191–193, #195–196 (5/5), close static integration PARTIAL. Diagnostic branches retained; static production profile deferred, no sixth PR or renamed continuation to evade cap. Advance distinct previously planned vector lane, subject to existing no-new-native-code constraint. See [PR accounting and acceptance](docs/engineering/static-integration-closure-2026-12-08.md).


**DP-STATIC-190-02 candidate:** explicit native-free static build profile and shared validation alias prepared; legacy profile unchanged by default. Static branch CI pending; see [profile design](docs/engineering/static-build-profile-2026-12-08.md). No release authority.


**Static profile CI correction:** Exact head 383f8ae9a0edc9730c4f8a9a58b08d947fd93a7b: all seven legacy jobs passed (runs 48025938310, 48025938129, 48025938159, 48025938231). Static run 48025938149/job 147338474064 passed six Node guard tests, 287 application tests, full Chromium TypeScript editor regression, two Chromium PNG exports (2400x1000 and 1588x2246, reference comparisons zero differing pixels); multilingual import test timed out at line 147 after saved v8 text matched because it still required legacy WASM status. Firefox/WebKit static and final audit evidence not reached. Correct both multilingual import/export expected status assertions using explicit test mode, preserve exact legacy expectations, retain saved-content/DOM/JSON/PNG/ink/network assertions, add bounded fixture status diagnostics. New exact-head CI pending.


**Prepared static CSP integration (not yet a PR or release candidate):** Based on PR #199 head 6c6943da816afde551a7e15fff21d51ad8457042, reuse reviewed diagnostic CSP from b2c95c4bd0dc09c4590014ac760ecf1fb6b7c0ac; static-only prefetch suppression, exact HTML hashes, loopback enforcement, positive and negative probes across Chromium/Firefox/WebKit, detached headers retained. Legacy profile stays unchanged; privacy remains separate. Await #199 exact-head and integrated main, reconcile successor against live main before opening PR. No deployment, new native development or paid service. See docs/engineering/static-csp-integration-2026-12-08.md.


**CSP candidate verification preparation:** #199 merged at fd86d91d358f567d3f2060708e4e0a7fd4361c80; verified identical tree to exact PR head 6c6943da816afde551a7e15fff21d51ad8457042. Reconcile successor ancestry without force push, preserve legacy behavior via early return in typed manifest hook, disable checkout credential persistence, scope temporary push CI to this CSP branch rather than obsolete static branch. Static integrated #199 job passed; other integrated checks pending at inspection. Run isolated CSP checks before PR, no production approval.


**Static CSP verification checkpoint:** PR #199 integrated main fd86d91d358f567d3f2060708e4e0a7fd4361c80: runs 48027455453, 48027455700, 48027455630, 48027455614 all passed (7 jobs). Isolated CSP head bae1508c6b7b70e06c29526cdd82dc0dfbfc678a run 48027991212 job 147345423056: 287 application and eight Node tests, full editor and all three browser engines CSP positive/negative probes plus multilingual/PNG; 15 files, 297877 bytes, largest 198698, zero maps, tree 8ccbe36da4d1d69f477bf5491d7d62131f7b0099a33241d459c6132eff4ac79c, zero known JS advisories. Detached headers: 3 HTML, 2 inline hashes, SHA 708421adf7670ede45f1f5b208033200fff91caa8277606d60a866d4503b00a2; artifact 16152712190 (521-byte ZIP, sha256:10a9f2b604a1e364b3a7f9e5e46ba1d2e6bb25d0d0cd882405437957b7823112). Not a website bundle or provider approval. PR #200 opened and registered; fresh CI pending.


**Privacy successor preparation (not yet accepted):** port previously tested default-off local storage, separate explicit preference, legacy bytes retention, pause/delete and actual shared-origin tab revocation to canonical dual-profile baseline 6f8f89c554e2aa9450b5fcb36f996f31c98b894b. Preserve static CSP and actual legacy WASM tests, adapt both browser drivers to explicit consent. See docs/engineering/static-privacy-integration-2026-12-08.md. Await #200 merge and integrated evidence before opening successor; no deployment or paid service.


**Privacy candidate safety review:** #200 merged at 07100cae537fd5aba05580dd128c44d9f22920e4 after seven PR checks passed; exact prior PR tree matches main. Added fail-closed read-error handling, canvas/storage revision guards during asynchronous restore, re-read exact saved bytes before applying, cancel pending autosave while busy and preserve history when no saved document was restored. Explicit cross-tab revocation observed even if re-enabled quickly; not atomic. Real browser synthetic selective read failure tests preserve unknown bytes with writes still available. Candidate isolated CI pending; no claim of complete concurrency proof or release approval.
