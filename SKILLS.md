# Engineering Skills and Playbooks

**2026-12-08 — Acceptance-driven delivery policy (effective only after this change merges):** The earlier five-opened-PR ceiling is superseded. All prior PR IDs remain assigned to the original feature, including abandoned and duplicate attempts. The canonical active feature and generated record govern work; reuse existing open PR, document acceptance gaps, exact-head and integration checks, resolve review threads and stop at verified acceptance or a real blocker. No paid service, new C/Rust development, publication or protection relaxation authorized. Older cap language below is historical, not operative.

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

**Reference main:** fd86d91d358f567d3f2060708e4e0a7fd4361c80 (dated snapshot; re-check live GitHub before acting).

**NOW:** **DP-STATIC-190-03 — Static-only CSP enforcement and verification** [CI_PENDING]. [PR #200](https://github.com/Rofikali/design-platform/pull/200) [Issue #190](https://github.com/Rofikali/design-platform/issues/190)

**NEXT:** DP-STATIC-190-04 [PLANNED] [Issue #190](https://github.com/Rofikali/design-platform/issues/190); DP-M3-VECTOR-01 [PLANNED]; DP-M3-PRECISION-01 [PLANNED]; DP-SEC-01 [BLOCKED] [Issue #118](https://github.com/Rofikali/design-platform/issues/118); DP-M1-ACC-02 [BLOCKED] [Issue #82](https://github.com/Rofikali/design-platform/issues/82); DP-M1-BG-09 [PLANNED] [Issue #85](https://github.com/Rofikali/design-platform/issues/85)

**Feature delivery:** DP-STATIC-190 — 7 opened PRs recorded since 2026-11-21. Acceptance-driven; no fixed PR ceiling. Reuse open work, preserve history, stop at verified acceptance or documented blocker. Historical table PRs are grandfathered.

**Review gate:** Owner-authorized autopilot may self-review and merge eligible PRs with zero mandatory human approvals after required exact-head/integration CI, security, branch rules and review-thread gates pass. Never present self-review as independent approval. No automatic publishing or deployment.

<!-- milestone-sync:end -->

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
