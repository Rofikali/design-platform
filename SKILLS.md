# Engineering Skills and Playbooks

**2026-12-08 — owner authorization and runtime alignment:** [Decision and multidisciplinary delivery contract](docs/engineering/owner-authorization-and-delivery.md). PR #182 merged; 7/7 exact-head and 6/6 applicable main jobs passed, issue #185 closed. #189 aligns verified Node 22.23.5 pins and retains protected CI. No release, spending, visibility change or new native application development authorized by general repository permission.

**2026-12-08 — active security lane:** P0 [issue #185](https://github.com/Rofikali/design-platform/issues/185) preempts vector implementation. Existing [PR #182](https://github.com/Rofikali/design-platform/pull/182) is explicitly re-scoped to `DP-SEC-185` (not governance-exempt), retaining prior governance work and the actual PR number. [Diagnostic run 47987410302](https://github.com/Rofikali/design-platform/actions/runs/47987410302) passed strict audit, frozen install, 287 unit tests and three-browser exports; protected PR and integrated main gates remain mandatory. The generated NOW block supersedes all older checkpoints.

**2026-12-08 continuation:** [DP-SEC-185 remediation runbook](docs/security/dp-sec-185-remediation.md) records the current red strict audit and isolated candidate experiment. [DP-M3-VECTOR specification](docs/product/vector-shape-specification.md) prepares the selected lane without activating product code. Preserve existing merge and release gates; no independent approval or remediation claimed.

**2026-12-03 — Harness-driven continuation adoption:** Owner requests Language Platform methodology transfer. Reconciled #178 merged at `5ff1cd427a0d9126d5f9e0c1c6c51d07d1d5795e`, exact head `7b238e2dc828667455350349e4534ee625c42e59`; [CI](https://github.com/Rofikali/design-platform/actions/runs/45555350746), [cross-browser](https://github.com/Rofikali/design-platform/actions/runs/45555350725), [audit](https://github.com/Rofikali/design-platform/actions/runs/45555350700), main CI/audit passed at inspection. Typography closed PARTIAL; bounded vector specification next. Three open dependency PRs #179–181 must be reviewed independently; no dependency merge or advisory remediation inferred. Adopt verified planning/checkpoint/CI-first rules; existing five-PR enforcement remains until a separate reviewed completion-policy migration. No new scheduler, dispatcher, spend, publication or product implementation. Read the scoped harness contract. [Contract](docs/engineering/harness-continuation.md).


**Reuse-first playbook:** [Reuse-first engineering and zero-unapproved-spend policy](docs/engineering/reuse-first-policy.md) governs REUSE-01–10. Native primitives first, proven open-source components next, justified custom code last. Preserve current work and stable feature budgets; no paid or mandatory remote service without explicit owner approval.

> **Current handoff (25 Nov 2026):** All authorized contributors resume live GitHub work across authors. Adopt existing PRs, count all opened PRs toward the stable feature cap, use a persistent branch for bounded commits, and verify exact-head gates before merging. The generated milestone snapshot supersedes older dated checkpoints. No security bypass or release authorization.

> **Autopilot execution recovery (23 Nov 2026):** [outcome-first continuation contract](docs/engineering/autopilot-execution-recovery.md) records precise handoff fields, resume-first implementation, two-no-code escalation, and L1–L7/CISSP/CCIE/Linux/SRE/CA-MBA gates. This is **not** a scheduler or a substitute for current GitHub CI and the task run record.

> **Autopilot execution:** [no-human-approval but gated PR lifecycle](docs/engineering/autopilot-zero-human-review.md), protected-main [ruleset JSON](.github/rulesets/autopilot-main-no-human-review.json), honest self-review, exact-head CI, and seven-section source-of-truth regeneration. No self-approval or release without separate authorization.

**PR enforcement:** Use one PR-body `Feature-ID: <ACTIVE-ID>` line, record GitHub's actual PR number in the milestone record, and regenerate seven sections in the same implementation PR. CI verifies the linkage; governance-only exemptions must be diff-limited and independently reviewed. For CLOSED features, record explicit DONE/PARTIAL/BLOCKED outcome.

**Feature execution rule (2026-11-21):** Follow [feature-delivery-policy.md](docs/engineering/feature-delivery-policy.md). Maximum **five PRs per feature**, count abandoned feature PR attempts, and after the budget is used close as DONE/PARTIAL/BLOCKED and advance to a different READY feature. Evidence labels are separate: merged source, exact-head CI, local Ubuntu/Docker Compose, manual accessibility, print, and release. Do not repeat table-only, closed Layers or closed Alignment PR iterations. DP-M3-IMAGE is CLOSED/PARTIAL (5/5 including #172); full image authoring remains incomplete, not a new PR authorization. Use the generated NOW selector.

This file is the practical companion to `AGENTS.md`. It describes how an agent should apply professional engineering, security, architecture, product, and management skills to this repository.

The goal is to build a real product and help the owner understand the decisions in easy English. A checklist is a prompt for investigation, not proof that the work was completed.

## Advanced feature addition and autopilot repair recipe (2026-11-22)

Follow the [proposed advanced features and phased milestones](docs/product/advanced-feature-roadmap.md), their [acceptance and risk matrix](docs/engineering/advanced-feature-acceptance.md), [source milestone record](docs/engineering/milestone-record.json), [live board](next.md) and [hourly runbook](docs/engineering/hourly-autopilot.md). Start by checking current main, PR state, feature budget and exact-head tests. Choose the smallest safe slice of the canonical active feature, after verifying live merges and acceptance dependencies. Continue the same branch and PR across contributors. Do not reattempt #162 or reopen closed Alignment/Layers/Table. Avoid a status-only PR when a safe substantive implementation task exists.

For each added feature, inventory current behavior and protect all existing elements, templates, localStorage, undo/redo, JSON v1–v5, Rust/WASM and TS fallback, PNG and print. When modifying shared contracts, use versioned schema/fixtures, targeted negative tests, visual/keyboard/export regression, manual NOT RUN notes and scoped ADR/HLD/LLD updates. Keep source code modular; only introduce new abstractions, API or infrastructure with demonstrated need. Future typography, shapes, rulers, grouping, multi-page exams, banner studio, direct PDF and assets are PLANNED not merged. Update `milestone-record.json` then generate exactly seven sections with `node scripts/sync-milestone-docs.mjs` (and `--check`); never hand-edit generated markers.

## 1. Principal Engineer playbook

For each milestone:
1. Restate the user problem and expected outcome.
2. Inspect the current implementation, tests, docs, and constraints before proposing a change.
3. Identify the smallest vertical slice that delivers observable value.
4. Map dependencies and ownership boundaries.
5. Compare at least one simpler alternative for consequential design choices.
6. Record assumptions, risks, migration needs, and deferred scope.
7. Implement in small reviewable commits.
8. Run targeted checks, then the relevant full suite.
9. Inspect CI results and fix failures before declaring completion.
10. Update docs and explain the result, evidence, and next step.

Do not make broad rewrites when a focused change will work. Do not merge based only on local confidence.

## 2. Product and business analysis (CA/MBA/Management)

Use this lens for product-shaping or commercially meaningful work:
- Customer segment, persona, job-to-be-done, pain point, current workaround, and buying trigger.
- Value proposition and differentiation; distinguish hypotheses from validated evidence.
- User journey, friction, activation, task completion, retention, and support needs.
- MVP prioritization by user value, risk reduction, effort, and dependency.
- Pricing hypotheses and packaging; test willingness to pay rather than assuming it.
- Revenue, COGS, gross profit, gross margin, contribution margin, fixed costs, operating profit, cash flow, and break-even.
- Cost drivers: hosting, storage, bandwidth, image processing, export compute, payment fees, support, and third-party licenses.
- Build-versus-buy and total cost of ownership.
- Roadmap, milestone exit criteria, risk register, owners, and decision log.

Useful formulas (state units and assumptions):
- Gross profit = Revenue - Cost of goods sold.
- Gross margin % = Gross profit / Revenue × 100.
- Contribution per paid unit = Selling price - variable cost per unit.
- Break-even units = Fixed costs / contribution per unit.
- Operating profit = Gross profit - operating expenses.

Never present estimates as actual results. Do not give definitive tax/legal advice.

## 3. Requirements and UX playbook

Before building a feature:
- Identify user, goal, trigger, normal path, alternate path, and failure path.
- Write acceptance criteria that can be observed and tested.
- Define empty, loading, success, validation-error, permission-denied, and failure states.
- Consider keyboard-only use, focus order, labels, contrast, zoom, touch targets, and assistive technology.
- Keep destructive actions explicit and recoverable where possible.
- Prefer progressive disclosure over exposing every advanced control at once.
- Validate workflows with real users; do not infer usability from developer testing alone.

## 4. Architecture and HLD/LLD playbook

### HLD questions
- What are the major runtime components and their responsibilities?
- What data crosses each boundary, and who owns it?
- Where are the trust boundaries?
- What is synchronous versus asynchronous?
- What are the deployment units and failure domains?
- What are the major cost, scaling, availability, and recovery constraints?
- What is the simplest architecture that meets current requirements?

Use C4 context/container/component diagrams and sequence/data-flow diagrams when they clarify these questions.

### LLD questions
- What are the modules, interfaces, types, invariants, and state transitions?
- How are invalid inputs rejected?
- What errors can occur and how are they represented?
- Which dependencies are injected or adapted?
- What are the concurrency, lifecycle, and resource-limit rules?
- What test seams make behavior deterministic?

Document the subset that matters. Do not create diagrams that merely restate code.

## 5. Architecture styles: selection guide

### Modular monolith
Default starting point. Separate cohesive modules inside one deployable application, enforce dependency direction, and test module contracts. Split services only when independent scaling, ownership, isolation, or release cadence justifies the operational cost.

### Domain-driven design (DDD)
Use when domain complexity is real:
- Establish ubiquitous language with users and domain experts.
- Identify entities, value objects, aggregates, invariants, domain services, and repositories only where useful.
- Define bounded contexts and explicit context boundaries.
- Keep domain rules independent from UI and infrastructure.
- Avoid anemic ceremony or creating aggregates for every data structure.

### Hexagonal / ports and adapters
Use to isolate core policy from external mechanisms:
- Domain/application logic defines ports (interfaces).
- Adapters implement persistence, HTTP, browser, filesystem, renderer, or third-party integration.
- Keep dependencies pointing inward.
- Test core behavior without requiring infrastructure.
- Avoid interfaces with only one trivial implementation unless they provide a real boundary or test seam.

### Clean / layered architecture
Use clear dependency direction and separation between presentation, application orchestration, domain policy, and infrastructure. Do not add layers that simply forward calls without protecting a boundary.

### Event-driven architecture
Use events when independent consumers, asynchronous workflows, or temporal decoupling are required. Define event ownership, schema/versioning, delivery guarantees, retries, idempotency, ordering, dead-letter handling, observability, and replay strategy. A domain event is a fact that happened; it is not every internal function call. Do not add a broker to the MVP without a demonstrated need.

### CQRS and sagas
Use CQRS when read and write models have materially different needs. Use sagas for multi-step distributed workflows with compensating actions. Both add complexity; do not adopt them by default.

## 6. SOLID, DRY, KISS, YAGNI playbook

- SRP: a module should have one coherent reason to change.
- OCP: extend behavior through stable boundaries when change pressure warrants it; do not predict every future variation.
- LSP: implementations must honor the behavior promised by their abstraction.
- ISP: keep interfaces focused on the needs of their consumers.
- DIP: high-level policy should not depend directly on low-level implementation details.
- DRY: centralize duplicated business rules and knowledge. Similar-looking code is not automatically the same concept.
- KISS: prefer the least complex design that safely solves the requirement.
- YAGNI: defer speculative capabilities until evidence or a committed requirement exists.

When reviewing, identify the actual maintenance or correctness problem each abstraction solves.

## 7. Design patterns playbook

Potential patterns and appropriate use:
- Strategy: interchangeable algorithms with a real selection point.
- Factory: controlled construction when creation rules are nontrivial.
- Adapter: translate an external API or runtime into an owned interface.
- Facade: provide a simpler boundary over a complex subsystem.
- Command: represent user operations for undo/redo, auditing, or replay.
- State: make a meaningful state machine explicit.
- Observer / Pub-Sub: notify multiple consumers when loose coupling is valuable.
- Repository: isolate persistence queries behind domain/application needs.
- Unit of Work: coordinate a transaction when multiple changes must commit together.
- Decorator: add composable behavior without changing the wrapped implementation.
- Builder: construct complex validated objects in readable steps.

For any pattern used, state the problem, why the pattern fits, alternatives, and test strategy. Avoid pattern proliferation.

## 8. Security engineering playbook

For a new feature or boundary:
1. Identify assets and sensitive data.
2. Draw trust boundaries and data flows.
3. Enumerate threats (STRIDE is a useful prompt).
4. Review relevant OWASP risks and secure defaults.
5. Define prevention, detection, containment, and recovery controls.
6. Add negative and boundary tests.
7. Record residual risks and owners.

For this editor, pay special attention to:
- Malicious JSON/documents, image decoders, fonts, SVG, and imported assets.
- XSS and unsafe DOM/SVG rendering.
- Remote resource loading and SSRF when server-side fetches exist.
- IDOR/BOLA and tenant isolation when accounts/API exist.
- Resource exhaustion through dimensions, pixel counts, element counts, page counts, decompression, render time, and output size.
- Secret handling, dependency/supply-chain risks, log redaction, retention, and deletion.
- Export sandboxing and temporary-file cleanup if untrusted content is rendered server-side.

Validate at the trusted server boundary. Client/WASM validation is not authorization. Do not claim security certification from automated scans alone.

## 9. Rust, TypeScript, and WASM playbook

- Keep the Rust core independent of browser and web-framework concerns.
- Use explicit types and validated constructors for domain invariants.
- Keep WASM glue thin and predictable; map errors deliberately.
- Maintain shared fixtures and parity tests across Rust, TypeScript, and WASM.
- Bound serialization and input sizes before expensive parsing.
- Avoid panics at untrusted boundaries; return typed errors.
- Test native behavior and browser integration separately.
- Keep TypeScript types aligned with the versioned Rust document contract.
- Treat TypeScript fallback as a separately tested implementation, not a hidden success path that masks WASM failure.

## 10. Data and document lifecycle playbook

For every persisted contract:
- Version it explicitly.
- Define canonical serialization and defaults.
- Specify validation and unknown-field behavior.
- Add fixtures for current and supported historical versions.
- Write explicit migrations and test old-to-new conversion.
- Preserve data that remains semantically valid.
- Reject unsupported or unsafe data with useful errors.
- Define size, count, and complexity limits.
- Consider backup, restore, export, deletion, and retention once server persistence exists.

## 11. Testing and QA playbook

Select tests by risk and behavior:
- Unit: pure logic and invariants.
- Integration: modules and adapters.
- Contract: schema/API compatibility.
- Migration: every supported old schema.
- Browser E2E: critical user journeys and actual downloads.
- Security: malformed inputs, authorization, injection, limits.
- Property/fuzz: parsers, geometry, serialization, and complex input spaces.
- Accessibility: automated checks plus manual keyboard/screen-reader audit.
- Visual regression: stable baselines with documented review and tolerances.
- Performance: representative workload and measured budgets.

Every report must distinguish passed, failed, skipped, not run, and not applicable. Preserve logs or CI links for material failures. Never rewrite tests merely to make a feature appear green; update expectations only when the contract intentionally changed.

## 12. Frontend/editor design playbook

Build the editor incrementally:
- Document model is the source of truth.
- Separate document state from transient UI state (selection, hover, active tool, drag preview).
- Use explicit commands for user-visible edits where undo/redo is required.
- Keep canvas rendering deterministic from document data.
- Keep pointer movement efficient; avoid expensive full-document work per pointer frame.
- Keep keyboard alternatives for core pointer interactions.
- Make selection, handles, controls, and focus states accessible.
- Treat image decode, font load, SVG import, and export as failure-prone operations.
- Keep import/export round trips covered by fixtures and browser tests.

Add shapes, tables, frames, grids, typography, and background/image tools as separate user-value milestones with acceptance criteria. Do not add audio/video as implied scope.

## 13. API, persistence, and distributed systems playbook

When server capabilities are introduced:
- Define resource ownership, authorization, validation, rate limits, idempotency, pagination, and error contracts.
- Use transactions for invariants spanning multiple database writes.
- Add indexes based on query patterns and measured plans.
- Define schema migrations and rollback/forward compatibility.
- For async jobs, define state transitions, retry policy, idempotency key, timeout, cancellation, dead-letter handling, and cleanup.
- For events, define event version, producer/consumer ownership, delivery semantics, ordering, replay, and observability.
- Keep tenant isolation tests mandatory.
- Start with a modular monolith and one database unless measured constraints say otherwise.

## 14. DevSecOps, SRE, and release playbook

- CI: formatting, linting, tests, type checks, build, dependency/security checks, and relevant browser tests.
- CD: controlled environments, least-privilege credentials, immutable artifacts, approvals where needed, and rollback strategy.
- Observability: structured logs, metrics, traces, correlation IDs, and actionable alerts when services exist.
- Reliability: define SLI/SLO only for meaningful user-facing service behavior; test backup/restore and failure recovery.
- Operations: document deployment, configuration, secrets, migration, incident, rollback, and support procedures.
- Cost: monitor compute, storage, bandwidth, database, third-party, and support costs against product assumptions.

## 15. Documentation deliverables

Create or update the relevant artifact when work changes:
- Product brief, personas, workflows, requirements, acceptance criteria, roadmap.
- HLD and LLD, C4 diagrams, sequence/data-flow diagrams, module contracts.
- ADRs for consequential architecture choices.
- Threat model, security controls, privacy/data lifecycle, residual risk.
- Test plan, regression evidence, accessibility audit, performance report.
- API and schema references, migration notes.
- Deployment/runbook, backup/restore, incident response, rollback.
- Pricing assumptions, unit economics, cost model, break-even analysis.

Suggested documentation map:
- `docs/product/`
- `docs/architecture/`
- `docs/security/`
- `docs/testing/`
- `docs/operations/`
- `docs/finance/`

## 16. Owner-facing delivery report

At the end of a milestone, explain:
1. What changed and what the user can now do.
2. Why the design was selected and which principles/patterns were applied.
3. HLD/LLD or trust-boundary impact.
4. Security, accessibility, and business/cost implications.
5. Exact tests and CI outcomes (including failures/skips).
6. Known limitations and deferred work.
7. PR/commit/live test links and the next smallest milestone.

Use easy English alongside correct technical vocabulary. Teach the reason, not only the command.


## 17. Permanent agent continuation and low-cost verification recipes

The following guides are repository-specific counterparts of the owner's imgengine playbooks; **do not** import that repository's C17/FFI/ABI requirements into Design Platform.

1. [Seven engineering review lenses](docs/engineering/seven-level-operating-model.md): proportional Junior → Mid → Senior → Tech Lead → Staff → Principal → Distinguished scrutiny with security/SRE/QA/finance.
2. [Milestone continuation](docs/engineering/agent-continuation-runbook.md): reconcile latest `main`, PRs and checks, choose one READY task and checkpoint. Documentation cannot initiate an asynchronous agent or authorize an automatic merge.
3. [Milestone handoff template](docs/engineering/agent-milestone-handoff.md): specify user outcome, in/out scope, schema, negative tests, threat boundaries, rollout, owner approval and exact SHA.
4. [Change-scoped verification](docs/engineering/change-scoped-verification.md): select targeted Rust, WASM, TypeScript, browser, export, Docker and dependency checks without suppressing required CI.
5. [CI evidence and minimal context](docs/engineering/ci-evidence-policy.md): report PASS/FAIL/PENDING/CANCELLED/SKIPPED/NOT RUN at current tested revision, link successful logs and read only failed steps when diagnosing.
6. [Document editor HLD/LLD](docs/architecture/document-editor-hld-lld.md): code-level ownership and lifecycle of versioned documents, localStorage and browser exports.
7. [Business strategy](docs/product/platform-business-strategy.md), [security operations](docs/security/security-and-privacy-operations.md) and [release gates](docs/operations/release-readiness.md): free-versus-paid and customer-data decisions remain proposals until approved and verified.

**Standing principle:** avoid expensive duplicate compilation and rapid speculative CI-triggering commits; batching unrelated milestones is not acceptable either. A single bounded coherent PR, with exact-head required tests, is the unit of review. A public repository's free standard Actions usage is not a reason to waste compute, and caching is not a correctness guarantee.


## 18. Scheduled hourly "go ahead" engineering autopilot

The owner enabled an independent ChatGPT task named **Design Platform Autopilot** (hourly, 24/7 until manually paused). When the task fires—or the owner manually says "go ahead"—follow the [hourly autopilot agreement](docs/engineering/hourly-autopilot.md) and [agent continuation](docs/engineering/agent-continuation-runbook.md). Fetch current GitHub and exact-head status; choose the highest-priority eligible unfinished NOW task; do one bounded change; record PR/CI/risks/next action. No repetitive full Docker/test builds. The latest owner rule authorizes the autopilot to review and merge PRs when current-head checks, security, protection and any actually configured review/thread requirements pass (zero required human approvals under the current active ruleset). Never fake independent review or bypass checks; no publishing, deployment, paid services, credentials or customer-data changes. A scheduled task is separate from Markdown and from GitHub Actions.

<!-- milestone-sync:start -->
<!-- GENERATED from docs/engineering/milestone-record.json by scripts/sync-milestone-docs.mjs. DO NOT EDIT. -->
### Milestone snapshot (generated: 2026-12-08)

**Reference main:** 89c108543b84eb54ef89f13220620d1982491cbc (dated snapshot; re-check live GitHub before acting).

**NOW:** **DP-BUILD-187-01 — Align supported Node runtime and reproducible build pins** [CI_PENDING]. [PR #189](https://github.com/Rofikali/design-platform/pull/189) [Issue #187](https://github.com/Rofikali/design-platform/issues/187)

**NEXT:** DP-M3-VECTOR-01 [PLANNED]; DP-M3-PRECISION-01 [PLANNED]; DP-SEC-01 [BLOCKED] [Issue #118](https://github.com/Rofikali/design-platform/issues/118); DP-M1-ACC-02 [BLOCKED] [Issue #82](https://github.com/Rofikali/design-platform/issues/82); DP-M1-BG-09 [PLANNED] [Issue #85](https://github.com/Rofikali/design-platform/issues/85)

**Feature budget:** DP-BUILD-187 — 1/5 PRs recorded since 2026-11-21. No sixth PR for the same feature; close it as done/partial with gaps, then advance. Historical table PRs are grandfathered.

**Review gate:** Owner-authorized autopilot may self-review and merge eligible PRs with zero mandatory human approvals after required exact-head/integration CI, security, branch rules and review-thread gates pass. Never present self-review as independent approval. No automatic publishing or deployment.

<!-- milestone-sync:end -->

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
