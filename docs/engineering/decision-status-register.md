# Project Status, Decisions and Evidence Register

**2026-12-08 — Acceptance-driven delivery policy (effective only after this change merges):** The earlier five-opened-PR ceiling is superseded. All prior PR IDs remain assigned to the original feature, including abandoned and duplicate attempts. The canonical active feature and generated record govern work; reuse existing open PR, document acceptance gaps, exact-head and integration checks, resolve review threads and stop at verified acceptance or a real blocker. No paid service, new C/Rust development, publication or protection relaxation authorized. Older cap language below is historical, not operative.

**2026-12-08 — owner authorization and runtime alignment:** [Decision and multidisciplinary delivery contract](owner-authorization-and-delivery.md). PR #182 merged; 7/7 exact-head and 6/6 applicable main jobs passed, issue #185 closed. #189 aligns verified Node 22.23.5 pins and retains protected CI. No release, spending, visibility change or new native application development authorized by general repository permission.

**2026-12-08 — active security lane:** P0 [issue #185](https://github.com/Rofikali/design-platform/issues/185) preempts vector implementation. Existing [PR #182](https://github.com/Rofikali/design-platform/pull/182) is explicitly re-scoped to `DP-SEC-185` (not governance-exempt), retaining prior governance work and the actual PR number. [Diagnostic run 47987410302](https://github.com/Rofikali/design-platform/actions/runs/47987410302) passed strict audit, frozen install, 287 unit tests and three-browser exports; protected PR and integrated main gates remain mandatory. The generated NOW block supersedes all older checkpoints.

**2026-12-03 — Harness-driven continuation adoption:** Owner requests Language Platform methodology transfer. Reconciled #178 merged at `5ff1cd427a0d9126d5f9e0c1c6c51d07d1d5795e`, exact head `7b238e2dc828667455350349e4534ee625c42e59`; [CI](https://github.com/Rofikali/design-platform/actions/runs/45555350746), [cross-browser](https://github.com/Rofikali/design-platform/actions/runs/45555350725), [audit](https://github.com/Rofikali/design-platform/actions/runs/45555350700), main CI/audit passed at inspection. Typography closed PARTIAL; bounded vector specification next. Three open dependency PRs #179–181 must be reviewed independently; no dependency merge or advisory remediation inferred. Adopt verified planning/checkpoint/CI-first rules; existing five-PR enforcement remains until a separate reviewed completion-policy migration. No new scheduler, dispatcher, spend, publication or product implementation. Read the scoped harness contract. [Contract](harness-continuation.md).


> **Owner-autonomous PR governance (23 Nov 2026):** [zero-human-approval ruleset and documentation reconciliation](autopilot-zero-human-review.md). This register is generated from a dated JSON snapshot; GitHub live CI and merge state take precedence.

**Decision 2026-11-21:** Previous semantic-table feature is closed to further table-only iteration after merged PR #153. At that historical checkpoint accessible layering was NOW (0/5), but it later closed PARTIAL; DP-M3-IMAGE was ACTIVE (1/5) after merged PR #165. Do not reuse this dated decision as the live task selector. The [feature-delivery policy](feature-delivery-policy.md) distinguishes source merged, hosted CI verified, local Ubuntu/Compose NOT RUN, screen-reader/physical print NOT RUN and release not authorized.

**Status:** Dated decisions/evidence register, reconciled 2026-11-16 with live GitHub. **Generated milestone status comes from [milestone-record.json](milestone-record.json);** historical boundary notes below are dated context, and live GitHub overrides all snapshots.

<!-- milestone-sync:start -->
<!-- GENERATED from docs/engineering/milestone-record.json by scripts/sync-milestone-docs.mjs. DO NOT EDIT. -->
### Milestone snapshot (generated: 2026-12-08)

**Reference main:** fd86d91d358f567d3f2060708e4e0a7fd4361c80 (dated snapshot; re-check live GitHub before acting).

**NOW:** **DP-STATIC-190-03 — Static-only CSP enforcement and verification** [CI_PENDING]. [PR #200](https://github.com/Rofikali/design-platform/pull/200) [Issue #190](https://github.com/Rofikali/design-platform/issues/190)

**NEXT:** DP-STATIC-190-04 [PLANNED] [Issue #190](https://github.com/Rofikali/design-platform/issues/190); DP-M3-VECTOR-01 [PLANNED]; DP-M3-PRECISION-01 [PLANNED]; DP-SEC-01 [BLOCKED] [Issue #118](https://github.com/Rofikali/design-platform/issues/118); DP-M1-ACC-02 [BLOCKED] [Issue #82](https://github.com/Rofikali/design-platform/issues/82); DP-M1-BG-09 [PLANNED] [Issue #85](https://github.com/Rofikali/design-platform/issues/85)

**Feature delivery:** DP-STATIC-190 — 7 opened PRs recorded since 2026-11-21. Acceptance-driven; no fixed PR ceiling. Reuse open work, preserve history, stop at verified acceptance or documented blocker. Historical table PRs are grandfathered.

**Review gate:** Owner-authorized autopilot may self-review and merge eligible PRs with zero mandatory human approvals after required exact-head/integration CI, security, branch rules and review-thread gates pass. Never present self-review as independent approval. No automatic publishing or deployment.

| Milestone | Status | PR / issue | Verified scope (not a live CI claim) |
| --- | --- | --- | --- |
| DP-M1-BG-07 — Image-backed PNG pixel acceptance | MERGED | [PR #112](https://github.com/Rofikali/design-platform/pull/112) | Downloaded PNG pixel and foreground regression merged |
| DP-M1-BG-08 — Image-backed Chrome print/PDF regression | MERGED | [PR #113](https://github.com/Rofikali/design-platform/pull/113) | Chrome print stylesheet and one-page PDF regression merged; physical printer unverified |
| DP-M1-ACC-03 — Keyboard-operated background image removal | MERGED | [PR #115](https://github.com/Rofikali/design-platform/pull/115) [Issue #82](https://github.com/Rofikali/design-platform/issues/82) | Tab/Space background-removal browser regression merged; final-head CI, dependency audit and cross-browser export passed. Manual accessibility issue #82 remains open |
| DP-M1-ACC-02 — Manual editor accessibility audit | BLOCKED | [Issue #82](https://github.com/Rofikali/design-platform/issues/82) | Requires real keyboard, NVDA or VoiceOver, zoom and contrast observations; automation cannot certify |
| DP-M1-BG-09 — Physical printer and PDF fidelity review | PLANNED | [Issue #85](https://github.com/Rofikali/design-platform/issues/85) | Automated Chrome PDF is not physical printer or cross-browser output certification |
| DP-M1-ACC-04 — Automated 200% zoom and keyboard layout regression | MERGED | [PR #119](https://github.com/Rofikali/design-platform/pull/119) [Issue #82](https://github.com/Rofikali/design-platform/issues/82) | PR #119 merged as 83f3945f on 2026-11-18; 320px/640px zoom/reflow and keyboard regressions integrated. PR-head application, cross-browser and dependency audit CI passed; manual screen-reader audit #82 remains open. |
| DP-SEC-01 — Production JavaScript picomatch advisory remediation | BLOCKED | [Issue #118](https://github.com/Rofikali/design-platform/issues/118) | PR #130 restored strict production dependency audit, but issue #118 remains open; independently verify actual advisory remediation and exposure before any production authorization. |
| DP-SEC-02 — Built Nuxt bundle dependency indicator inventory | MERGED | [PR #120](https://github.com/Rofikali/design-platform/pull/120) [Issue #118](https://github.com/Rofikali/design-platform/issues/118) | PR #120 merged as adb3bd1f into main on 2026-11-18. Rust/Nuxt, browser, cross-browser, doc sync and Rust audit passed; JS audit passed ONLY with owner-approved development exception through 2026-12-02, not a fix or production approval. |
| DP-DEPS-01 — Nuxt 4 compatibility upgrade | MERGED | [PR #98](https://github.com/Rofikali/design-platform/pull/98) [Issue #118](https://github.com/Rofikali/design-platform/issues/118) | Nuxt 4.6.4 PR #98 merged into main as 9ccac618 on 2026-11-18. Nuxt/Rust, browser export, Docker, docs and dependency checks passed on integrated head b8d73662; JS audit passed with DEVELOPMENT-ONLY picomatch exception, not a vulnerability fix or release approval. |
| DP-M2-TBL-02A — Accessible first table-cell editing workflow | MERGED | [PR #123](https://github.com/Rofikali/design-platform/pull/123) | PR #123 merged as 32e9c5a5 on 2026-11-18: add table, accessible cell selection/editing, text bounds, JSON/history/autosave and browser regression. Exact-head Nuxt, Rust, PNG cross-browser, doc and audit checks passed; manual a11y remains open. |
| DP-M2-TBL-02B — Bounded accessible table row and column commands | DEFERRED | — | Row/column add/delete, Unicode bounds, history and browser regression are merged; residual manual usability, accessibility and fidelity acceptance is deferred to issues #82/#85. No more table-only PRs in this cycle. |
| DP-M2-TBL-02C — Over-budget imported table regression | MERGED | [PR #138](https://github.com/Rofikali/design-platform/pull/138) | PR #138 merged into main as b033a44d on 2026-11-20; malformed 20,001-code-point imported table rejection and source immutability regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02D — Header-row deletion schema-v5 history regression | MERGED | [PR #139](https://github.com/Rofikali/design-platform/pull/139) | PR #139 merged into main as ce249b53 on 2026-11-20; sole-header deletion, schema-v5 serialization and undo/redo regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02E — Maximum-width table column deletion history regression | MERGED | [PR #140](https://github.com/Rofikali/design-platform/pull/140) | PR #140 merged into main as d21215d4 on 2026-11-20; 20-column deletion Unicode, history and schema-v5 regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02F — First-row header insertion history regression | MERGED | [PR #141](https://github.com/Rofikali/design-platform/pull/141) | PR #141 merged into main as 92e25a6b on 2026-11-20; header insertion Unicode and undo/redo regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02G — Headerless row insertion schema-v5 history regression | MERGED | [PR #147](https://github.com/Rofikali/design-platform/pull/147) | PR #147 merged as 1cdcbc7e on 2026-11-20; headerless row insertion Unicode/schema-v5 history regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02H — Single-column deletion safety regression | MERGED | [PR #146](https://github.com/Rofikali/design-platform/pull/146) | PR #146 merged into main as 14bfe826 on 2026-11-20; invalid single-column deletion preserves Unicode, header and schema-v5 content; no production release. |
| DP-M2-TBL-02I — Headerless first-row deletion schema-v5 history regression | MERGED | [PR #148](https://github.com/Rofikali/design-platform/pull/148) | PR #148 merged at 6a3f9d07 on 2026-11-20; headerless first-row deletion Unicode/schema-v5 history regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02J — Maximum-height final-row deletion history regression | MERGED | [PR #149](https://github.com/Rofikali/design-platform/pull/149) | PR #149 merged as bd11eee6 on 2026-11-20; maximum-height final-row deletion, Unicode/schema-v5 history regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02K — Headerless first-column insertion history regression | MERGED | [PR #150](https://github.com/Rofikali/design-platform/pull/150) | PR #150 merged as be9a850f on 2026-11-20; headerless first-column insertion schema-v5 Unicode and undo/redo regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02L — Headerless final-column deletion history regression | MERGED | [PR #151](https://github.com/Rofikali/design-platform/pull/151) | PR #151 merged as 89089548 on 2026-11-20; headerless final-column deletion schema-v5 Unicode and undo/redo regression integrated; manual accessibility remains open. |
| DP-M2-TBL-02M — Exact Unicode aggregate-budget row insertion history regression | MERGED | [PR #152](https://github.com/Rofikali/design-platform/pull/152) | PR #152 merged as 6be18e92 on 2026-11-21; Unicode aggregate-budget row/column insertion, deletion recovery and schema-v5 history regressions integrated; manual accessibility remains open. |
| DP-M2-TBL-02N — Column deletion Unicode budget recovery history regression | MERGED | [PR #153](https://github.com/Rofikali/design-platform/pull/153) | PR #153 merged as 535cd059 on 2026-11-21. Column removal recovers Unicode aggregate budget; code/history regression integrated. Manual user, native Ubuntu Compose and physical print NOT RUN. |
| DP-M3-LAYERS-01 — Accessible element layering and ordering | DEFERRED | [PR #159](https://github.com/Rofikali/design-platform/pull/159) [Issue #158](https://github.com/Rofikali/design-platform/issues/158) | Four Layers PRs merged with CI evidence; browser stacking, keyboard and export acceptance remains partial in issue #158. Manual #82/#85 and native Ubuntu Compose NOT RUN. |
| DP-M3-ALIGN-01 — Basic alignment and optional snapping | DEFERRED | [PR #164](https://github.com/Rofikali/design-platform/pull/164) | PRs #160 #162 #163 #164 merged; keyboard alignment and opt-in pointer snapping implemented. Manual screen reader #82, physical print #85 and native Ubuntu Compose NOT RUN; security release #118 OPEN. Closed PARTIAL without a fifth PR. |
| DP-M3-IMAGE-01 — Foreground image element authoring | MERGED | [PR #172](https://github.com/Rofikali/design-platform/pull/172) | PR #172 merged staged v6 raster utilities only. Feature CLOSED/PARTIAL (5/5); production editor, history/autosave and PNG/print parity incomplete. Exact-head and integrated CI not verified; no release approval. |
| DP-M3-TYPO-01 — Advanced typography and multilingual font handling | MERGED | [PR #178](https://github.com/Rofikali/design-platform/pull/178) | PR #178 exact-head CI, cross-browser export and audit passed; main CI/audit passed. Multilingual ink baseline only; font binaries, licensing, actual glyph/IME, embedding and physical print remain unverified. |
| DP-M3-VECTOR-01 — Bounded vector shape library | PLANNED | — | Distinct vector geometry remains planned; no implementation PR opened. Preserve schema parity and no-new-native-code constraint. |
| DP-M3-PRECISION-01 — Optional guides rulers and precision layout | PLANNED | — | Opt-in rulers, guide lines, margins, safe-area overlays and spacing measurement without changing established alignment/snapping or default exports. |
| DP-M3-OBJECT-01 — Optional object grouping locking rotation and styles | PLANNED | — | Future grouped transforms, lock, flip, rotation, opacity and fills; require bounded schema, accessibility, selection/history and output parity; no bulk editor rewrite. |
| DP-M4-EXAM-PAGES-01 — Multi-page exam documents and print pagination | PLANNED | — | Design and test a versioned multi-page model, A4 pagination, headers, footers and page numbers with compatibility to v1-v5; manual physical print remains an external release gate. |
| DP-M4-EXAM-TOOLS-01 — Structured exam question and marks components | PLANNED | — | Candidate sections, numbering, reusable questions, marks and bounded math typography after multi-page schema acceptance; keep existing templates unchanged. |
| DP-M4-BANNER-01 — Professional shop banner preset and price components | PLANNED | — | Candidate print dimension presets, reusable price cards, editable brand blocks and opt-in user-supplied QR data; depend on image/typography and print validation. |
| DP-M4-ASSETS-01 — Offline local assets and brand kit | PLANNED | — | Optional local raster assets and palette library with consent, quotas, license/ownership and backup policy; never silently migrate or delete existing localStorage. |
| DP-M4-TEMPLATES-01 — Reusable template blocks and variables | PLANNED | — | Curated exam/shop editable blocks and bounded template variable substitution; retain existing starter templates and portable JSON without remote fetches. |
| DP-M4-PRINT-01 — Preflight print and raster quality diagnostics | PLANNED | — | Candidate warnings for clipping, page dimensions, margins, crop/bleed, effective DPI and fonts; physical printer issue #85 must be manually accepted before release. |
| DP-M4-PDF-01 — Direct downloadable PDF output | PLANNED | — | Add direct browser-local PDF as an optional path alongside existing print-dialog PDF, with license/font/page-size/fidelity tests; no automatic server infrastructure. |
| DP-M5-RELEASE-01 — Security accessibility and print release acceptance | BLOCKED | — | Release remains blocked pending actual picomatch advisory exposure review #118, manual assistive technology #82, physical print #85, Docker Compose and owner release signoff. |
| DP-M5-BIZ-01 — User research product support and finance validation | PLANNED | — | Interview teachers and shops, measure first useful export, failures and repeat use; evaluate support costs, licensing and privacy before optional paid/cloud offering. |
| DP-SEC-185-01 — Remediate strict JavaScript and Rust dependency audit failures | MERGED | [PR #182](https://github.com/Rofikali/design-platform/pull/182) [Issue #185](https://github.com/Rofikali/design-platform/issues/185) | PR #182 merged after 7/7 exact-head jobs passed; exact dependency blobs and 6/6 applicable integrated main jobs verified. Issue #185 closed; remaining risks tracked separately. |
| DP-SEC-185-02 — Verify integrated main after security remediation | MERGED | [PR #182](https://github.com/Rofikali/design-platform/pull/182) [Issue #185](https://github.com/Rofikali/design-platform/issues/185) | Verified main CI 47990795640, audit 47990795620 and devcontainer 47990795534 all successful; cross-browser passed on exact PR head, no push-triggered main run. Scoped #185 closed. |
| DP-BUILD-187-01 — Align supported Node runtime and reproducible build pins | MERGED | [PR #189](https://github.com/Rofikali/design-platform/pull/189) [Issue #187](https://github.com/Rofikali/design-platform/issues/187) | PR #189 exact-head CI, cross-browser, audit and devcontainer passed; merged at 95b4b1db. Latest main 338be1e6 CI/audit/devcontainer pass. Node 22.23.5 pins integrated; issue #187 closure still separate. |
| DP-STATIC-190-01 — Reconcile and promote reviewed dependency candidate | MERGED | [PR #195](https://github.com/Rofikali/design-platform/pull/195) [Issue #190](https://github.com/Rofikali/design-platform/issues/190) | PR #195 merged b0fcdf08; 7/7 PR and 6/6 integrated checks passed, zero known JS advisories. #196 duplicate closed, identical lock verified. Major overrides remain tracked. |
| DP-STATIC-190-02 — Separate explicit static production profile | MERGED | [PR #199](https://github.com/Rofikali/design-platform/pull/199) [Issue #190](https://github.com/Rofikali/design-platform/issues/190) | PR #199 merged; eight PR jobs and seven integrated jobs passed. Native-free static profile, 287 application and six Node tests, full editor and three browser engines, zero JS advisories. |
| DP-STATIC-190-03 — Static-only CSP enforcement and verification | CI_PENDING | [PR #200](https://github.com/Rofikali/design-platform/pull/200) [Issue #190](https://github.com/Rofikali/design-platform/issues/190) | Isolated run 48027991212 passed 287 app + 8 Node tests, strict CSP on three engines, zero JS advisories. PR #200 exact-head and integration checks pending. |
| DP-STATIC-190-04 — Opt-in browser storage and privacy controls | PLANNED | [Issue #190](https://github.com/Rofikali/design-platform/issues/190) | Reconcile verified diagnostic privacy changes with canonical build profiles; preserve legacy documents and test actual cross-tab revocation, deletion and reload. |

<!-- milestone-sync:end -->

## Advanced roadmap and evidence authority (2026-11-22)

The [future job catalogue](../product/advanced-feature-roadmap.md) and [acceptance matrix](advanced-feature-acceptance.md) are **proposals**; the structured milestone source above, [live next board](../../next.md) and GitHub exact SHA determine real task status. DP-M3-IMAGE PR #165 merged at `222e550e31e859b2b8e06538f27d07f424a88e19`; foreground authoring was IN_PROGRESS (1/5) at that checkpoint. Current status is determined by the generated record, and #118/#82/#85 still block production acceptance. Existing UI and schema-v1–v5 compatibility are protected.

## Status definitions

- **IMPLEMENTED:** observed in source at identified revision; may need current tests.
- **PROPOSED:** planning/ADR only, not an existing feature.
- **VERIFIED:** specific test/workflow executed on stated revision.
- **IN REVIEW:** PR open, not merged.
- **BLOCKED/UNKNOWN:** evidence or decision unavailable.
- **RELEASED:** separately approved, shipped artifact/environment supported by release evidence.

## Historical source-informed boundaries (dated observations, not live state)

| Area | Status / evidence | Important qualification |
| --- | --- | --- |
| Nuxt/Vue/TypeScript editor | IMPLEMENTED | UI and browser paths require ongoing accessibility regression |
| Rust design-core + thin WASM adapter | IMPLEMENTED | No native C ABI or C17 engine in this product |
| Schema v4 frame and visual-grid model | IMPLEMENTED in repo design/contracts | Grid ≠ data-bearing Table |
| v1–v3 migration paths | IMPLEMENTED in documented core; test per revision | Future v5 not assumed |
| Browser-local JSON save/reopen | IMPLEMENTED | localStorage is not server backup |
| Page raster background image | IMPLEMENTED as page-level asset | Not an independently editable image element |
| PNG export and browser print | IMPLEMENTED | Direct PDF generator and universal print fidelity not established |
| Semantic Tables v5 | PROPOSED in ADR-0006 and milestone document | Requires model, migration, UI, history, keyboard/export tests |
| Rust/Axum API, PostgreSQL, accounts | DEFERRED / PROPOSED | Not current runtime or permission to collect user data |
| Payment, paid tier, collaboration | PROPOSED | No approved price, processor, billing model or demand proof |
| Accessibility/keyboard/screen reader | PARTIAL / UNVERIFIED manual gate | Issue #82 / manual worksheet should be reconciled |
| Cross-browser PNG CI improvement | **OPEN / FAILED** [PR #102](https://github.com/Rofikali/design-platform/pull/102), head `00c926d651883f46783347e1e88cd7f223b99de0` | CI, audit and dev Docker success; [cross-browser #16](https://github.com/Rofikali/design-platform/actions/runs/43825386593) failed: export status overwritten by autosave announcement; do not merge on partial green |
| M1 baseline report | [PR #101](https://github.com/Rofikali/design-platform/pull/101) **MERGED**, documentation evidence | Reports are dated; revalidate current SHA before claiming fresh test results |
| Seven-level documentation handbook | [PR #103](https://github.com/Rofikali/design-platform/pull/103) **MERGED** at `c6a03ba5f378f237e442377e44bfefc28a52fcf6` | Docs only: it does not release a SaaS or fix runtime defects |
| Semantic Tables v5 core | [Draft PR #93](https://github.com/Rofikali/design-platform/pull/93) **OPEN** on old head `e8cfcfd3539dfccd9986eabd82d1fb05a24f30b9` | Proposed partial core/readonly slice; migration/rebase and latest checks needed; not editable table functionality |
| Nuxt major-version dependency bump | [PR #98](https://github.com/Rofikali/design-platform/pull/98) **OPEN** | [CI failed](https://github.com/Rofikali/design-platform/actions/runs/43826311389); [dependency audit passed](https://github.com/Rofikali/design-platform/actions/runs/43826311510) on its own SHA, not a merge gate pass |
| Legacy background feature branch | [Draft PR #87](https://github.com/Rofikali/design-platform/pull/87) **OPEN** | Compare against main's already present background implementation; do not replay old migrations |
| Manual accessibility | [Issue #82](https://github.com/Rofikali/design-platform/issues/82) **OPEN** | Screen reader, keyboard, focus, zoom and contrast remain to be verified |
| Background-image acceptance | [Issue #85](https://github.com/Rofikali/design-platform/issues/85) **OPEN** | Existing implementation does not prove every remove/history/export/print acceptance case |

## Decision principles

| Decision | Rationale | Revisit trigger |
| --- | --- | --- |
| Local-first browser prototype | Avoid premature hosting/account cost | Real sync or shared team demand |
| Framework-independent Rust document core | Stable schema, commands and native/WASM tests | Measured incompatibility, accepted ADR |
| Thin WASM adapter | Reuse validation, minimize duplicated policy | Contract boundary changes |
| Nuxt/Vue/TS frontend | Current implemented UI | Unambiguous need for replacement |
| No premature microservices, Redis, queue, Kubernetes | Operational cost disproportionate to prototype | Measured service-specific need |
| First-class semantic Table rather than Grid + text | Atomic identity, row/cell data, accessibility and history | Accepted schema design changes |
| No premature billing | Cost and user value not validated | Retained paying demand, security/finance approval |

## Milestone closure record

```text
Milestone/task ID:
Issue and PR:
Implementation / merge / release SHAs (distinct):
Exact tested SHA and workflow/run URLs:
Acceptance requirements passed:
Manual checks completed:
Cost/resource implication:
Known risks, deferred scope and rollback:
Owner decision:
Next READY task:
```

Keep dated decisions with ADRs and actual acceptance in PRs; do not duplicate entire implementation history here. Reconcile this register and `next.md` at each merge and before release.
