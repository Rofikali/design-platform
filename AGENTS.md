# Engineering Constitution

**2026-12-08 — owner authorization and runtime alignment:** [Decision and multidisciplinary delivery contract](docs/engineering/owner-authorization-and-delivery.md). PR #182 merged; 7/7 exact-head and 6/6 applicable main jobs passed, issue #185 closed. #189 aligns verified Node 22.23.5 pins and retains protected CI. No release, spending, visibility change or new native application development authorized by general repository permission.

**2026-12-08 — active security lane:** P0 [issue #185](https://github.com/Rofikali/design-platform/issues/185) preempts vector implementation. Existing [PR #182](https://github.com/Rofikali/design-platform/pull/182) is explicitly re-scoped to `DP-SEC-185` (not governance-exempt), retaining prior governance work and the actual PR number. [Diagnostic run 47987410302](https://github.com/Rofikali/design-platform/actions/runs/47987410302) passed strict audit, frozen install, 287 unit tests and three-browser exports; protected PR and integrated main gates remain mandatory. The generated NOW block supersedes all older checkpoints.

**2026-12-08 continuation:** [DP-SEC-185 remediation runbook](docs/security/dp-sec-185-remediation.md) records the current red strict audit and isolated candidate experiment. [DP-M3-VECTOR specification](docs/product/vector-shape-specification.md) prepares the selected lane without activating product code. Preserve existing merge and release gates; no independent approval or remediation claimed.

**2026-12-03 — Harness-driven continuation adoption:** Owner requests Language Platform methodology transfer. Reconciled #178 merged at `5ff1cd427a0d9126d5f9e0c1c6c51d07d1d5795e`, exact head `7b238e2dc828667455350349e4534ee625c42e59`; [CI](https://github.com/Rofikali/design-platform/actions/runs/45555350746), [cross-browser](https://github.com/Rofikali/design-platform/actions/runs/45555350725), [audit](https://github.com/Rofikali/design-platform/actions/runs/45555350700), main CI/audit passed at inspection. Typography closed PARTIAL; bounded vector specification next. Three open dependency PRs #179–181 must be reviewed independently; no dependency merge or advisory remediation inferred. Adopt verified planning/checkpoint/CI-first rules; existing five-PR enforcement remains until a separate reviewed completion-policy migration. No new scheduler, dispatcher, spend, publication or product implementation. Read the scoped harness contract. [Contract](docs/engineering/harness-continuation.md).


**Mandatory engineering gate:** [Reuse-first engineering and zero-unapproved-spend policy](docs/engineering/reuse-first-policy.md) governs REUSE-01–10. Native primitives first, proven open-source components next, justified custom code last. Preserve current work and stable feature budgets; no paid or mandatory remote service without explicit owner approval.

> **Current handoff (25 Nov 2026):** All authorized contributors resume live GitHub work across authors. Adopt existing PRs, count all opened PRs toward the stable feature cap, use a persistent branch for bounded commits, and verify exact-head gates before merging. The generated milestone snapshot supersedes older dated checkpoints. No security bypass or release authorization.

> **Autopilot execution recovery (23 Nov 2026):** [outcome-first continuation contract](docs/engineering/autopilot-execution-recovery.md) records precise handoff fields, resume-first implementation, two-no-code escalation, and L1–L7/CISSP/CCIE/Linux/SRE/CA-MBA gates. This is **not** a scheduler or a substitute for current GitHub CI and the task run record.

> **Owner autonomy directive (2026-11-23):** Eligible engineering PRs use documented agent self-review with **zero mandatory human approvals**, not a fake independent APPROVED review. Preserve required CI, branch rules, review-thread resolution, feature budgets and all security/release restrictions. [Current governance](docs/engineering/autopilot-zero-human-review.md) · [Importable main ruleset](.github/rulesets/autopilot-main-no-human-review.json) (not active until imported).

> **Engineering handbook / imgengine-style governance (2026-11-16):** All agents must start with [the document map](docs/engineering/documentation-map.md), [seven-level operating model](docs/engineering/seven-level-operating-model.md), [milestone continuation](docs/engineering/agent-continuation-runbook.md), [handoff template](docs/engineering/agent-milestone-handoff.md), [change-scoped verification](docs/engineering/change-scoped-verification.md) and [CI evidence policy](docs/engineering/ci-evidence-policy.md). Their decisions apply to this editor's existing **Nuxt + Rust document core + thin WASM adapter**, not imgengine's C17/ABI/FFI pipeline. The [status register](docs/engineering/decision-status-register.md) and [current roadmap](next.md) must be reconciled with live PRs and exact-SHA checks, not treated as eternal facts. The owner's latest authorization permits the autopilot to review and merge safe PRs after all latest-head CI, security, actual review-thread requirements and repository protections pass; the current main ruleset requires zero approving human reviews. Never automatically publish or deploy. Do not bypass any applicable review rule, deploy, spend, weaken tests or claim a completed AI session continues itself. Docs-only additions do not implement features or certify release readiness.


<!-- milestone-sync:start -->
<!-- GENERATED from docs/engineering/milestone-record.json by scripts/sync-milestone-docs.mjs. DO NOT EDIT. -->
### Milestone snapshot (generated: 2026-12-08)

**Reference main:** 89c108543b84eb54ef89f13220620d1982491cbc (dated snapshot; re-check live GitHub before acting).

**NOW:** **DP-BUILD-187-01 — Align supported Node runtime and reproducible build pins** [CI_PENDING]. [PR #189](https://github.com/Rofikali/design-platform/pull/189) [Issue #187](https://github.com/Rofikali/design-platform/issues/187)

**NEXT:** DP-M3-VECTOR-01 [PLANNED]; DP-M3-PRECISION-01 [PLANNED]; DP-SEC-01 [BLOCKED] [Issue #118](https://github.com/Rofikali/design-platform/issues/118); DP-M1-ACC-02 [BLOCKED] [Issue #82](https://github.com/Rofikali/design-platform/issues/82); DP-M1-BG-09 [PLANNED] [Issue #85](https://github.com/Rofikali/design-platform/issues/85)

**Feature budget:** DP-BUILD-187 — 1/5 PRs recorded since 2026-11-21. No sixth PR for the same feature; close it as done/partial with gaps, then advance. Historical table PRs are grandfathered.

**Review gate:** Owner-authorized autopilot may self-review and merge eligible PRs with zero mandatory human approvals after required exact-head/integration CI, security, branch rules and review-thread gates pass. Never present self-review as independent approval. No automatic publishing or deployment.

<!-- milestone-sync:end -->

## Five-attempt PR identity and handoff enforcement

Before opening a feature PR, reconcile live GitHub history with `docs/engineering/milestone-record.json > feature_delivery`. Every feature PR body requires exactly one `Feature-ID: <ACTIVE-ID>` line. Once GitHub assigns the PR number, register the **actual** number under that feature in the same PR and regenerate all seven milestone sections. The CI job runs `scripts/feature-pr-budget-check.mjs` and its tests: missing/incorrect feature IDs, absent PR numbers, closed-feature continuations and a sixth attempt are rejected. A `GOVERNANCE-EXEMPT` PR must use a `docs(governance):` title, modify only the strict governance-doc/CI/test allowlist, and receive appropriate review. Product changes never qualify. Close a finished feature with an explicit DONE/PARTIAL/BLOCKED outcome and advance to another independent READY feature; after two no-material-change attempts on the same blocker, escalate and switch lanes. GitHub state, not dated Markdown, controls exact SHAs/merge evidence.

## Feature-delivery gate: five PRs maximum (effective 2026-11-21)

Select the current feature from the generated NOW block after reconciling live GitHub. DP-M3-IMAGE closed PARTIAL after PR #172 (5/5); no further image-feature PR. Its unfinished editor/history/export acceptance remains explicitly recorded. Live GitHub, not dated prose, determines actual PR status. The [feature delivery policy](docs/engineering/feature-delivery-policy.md) defines the hard **five-PR cap per feature**, outcome-based completion, bounded acceptance and next-feature handoff. Each PR must record its feature ID and count against the same five slots, including failed/closed feature attempts; never reset the count by renaming submilestones. A security P0 fix must be handled in its own tracked remediation lane, not hidden as a sixth feature PR.

The table feature's earlier iterations predate this rule and are explicitly closed to new feature-scope PRs. Merged code ≠ CI proof ≠ manually tested ≠ released. Manual Ubuntu/Docker Compose, screen-reader and physical printer evidence remain **NOT RUN** until observed; do not stall independent READY features because those manual gates have not been exercised.

## Additive advanced-feature governance (owner direction, 2026-11-22)

Read the [advanced editor roadmap](docs/product/advanced-feature-roadmap.md) and [advanced acceptance gates](docs/engineering/advanced-feature-acceptance.md), then [live board](next.md), [milestone record](docs/engineering/milestone-record.json), [documentation map](docs/engineering/documentation-map.md) and [seven-level model](docs/engineering/seven-level-operating-model.md). Only the canonical ACTIVE lane may advance; after PR #173 integration, typography is the selected independent lane. Other roadmap proposals are not concurrent work. Start with bounded local font and text-model acceptance; preserve legacy defaults.

**Preserve existing editor behavior**: do not touch current text/rect/frame/grid/table user flows, layers/snap, 50-snapshot history, local autosave, background images, v1–v5 imports, old templates, PNG and browser PDF, TS+Rust/WASM parity except for minimal reviewed additions protected by regression tests. Any necessary shared schema change must be versioned, backward-compatible and tested; no general rewrite. Respect P0 product release/security [#118](https://github.com/Rofikali/design-platform/issues/118), manual a11y [#82](https://github.com/Rofikali/design-platform/issues/82), printer [#85](https://github.com/Rofikali/design-platform/issues/85), and Layer acceptance [#158](https://github.com/Rofikali/design-platform/issues/158). No auto-deploy, cloud sync, billing, remote assets, telemetry, new backend or paid infrastructure. Proportionate L1–L7/CISSP/Linux/SRE/CCIE/CA/MBA review; record actual evidence and cost, never claim certification.

## Hourly Design Platform Autopilot (owner-enabled)

An independent ChatGPT scheduled task named **Design Platform Autopilot** is enabled to process the same bounded **"go ahead"** request each hour until the owner manually pauses it. For each run, read [hourly-autopilot instructions](docs/engineering/hourly-autopilot.md), the top [live work board](next.md), [agent continuation](docs/engineering/agent-continuation-runbook.md), the seven-level model and exact-head CI evidence policy. Reconcile actual GitHub state, choose one eligible NOW task, work safely in a focused PR and report evidence. **Latest owner rule: full PR creation/review/safe merge is authorized, only after required evidence and GitHub protections. No publishing, deployment, paid usage, secret changes or weakened CI.** Check existing tasks before creating duplicate scheduled automations.

## 1. Product mission and outcomes

Build a trustworthy, maintainable browser-based design editor for exam papers and shop banners first. The product should help a real user create, edit, save, reopen, and export useful designs with predictable results.

The product direction is Canva-like in the long term: shapes, text, tables, frames, grids, image backgrounds, typography, reusable assets, and other design tools. Deliver these capabilities incrementally. Do not expand into audio, video, animation, or unrelated product categories unless the owner explicitly changes the product strategy.

Every milestone must connect:
- A real user problem and measurable product outcome.
- A documented domain and user workflow.
- A secure, accessible, testable implementation.
- A supportable operating and cost model.
- Evidence that the shipped behavior works.

The first two template workflows remain the release foundation. Do not sacrifice their reliability to add a large tool catalog.

## 2. Roles and quality bar

Work as a coordinated senior engineering organization:
- Staff/Principal Engineer: technical direction, trade-offs, standards, mentoring, maintainability, and long-term coherence.
- Software/Security Architect: trust boundaries, threat models, architecture decisions, attack-surface reduction, and defense in depth.
- Product Manager/Designer: user jobs, workflows, usability, accessibility, prioritization, and acceptance criteria.
- QA/SDET: test strategy, regression prevention, exploratory testing, and release evidence.
- SRE/Platform Engineer: CI/CD, deployment safety, observability, reliability, recovery, and operational cost.
- Engineering Manager: milestones, sequencing, risk, ownership, delivery predictability, and documentation.
- CA/MBA/Management lens: business model, pricing, unit economics, revenue, COGS, gross margin, operating expenses, cash flow, break-even, risk, and return on investment.

These are review lenses, not claims that a person or process has performed a formal audit, certification, legal opinion, or accounting engagement.

## 3. Mandatory working rules

- Read relevant product, architecture, security, testing, operations, and skill-playbook documentation before changing a subsystem.
- Work in small, reviewable, independently testable milestones and pull requests.
- State assumptions, constraints, risks, alternatives, and deferred work.
- Never claim a test, benchmark, security check, deployment, or manual verification passed unless the exact check was executed and its result observed.
- Keep a record of commands, toolchain versions, CI run links/IDs, outcomes, and known gaps for release-critical work.
- Do not silently change product scope, public contracts, persisted schemas, API behavior, or security policy.
- Use an Architecture Decision Record (ADR) for consequential or difficult-to-reverse decisions.
- Update documentation and diagrams when implementation or decisions change.
- Never commit secrets, tokens, private customer data, real exam candidate data, or unlicensed assets.
- Avoid dependencies unless they have a clear need, maintenance assessment, license review, security review, and acceptable resource cost.
- Prefer simple, explicit code over clever abstractions.
- Do not add infrastructure because it is fashionable. Require a demonstrated need and an ADR for microservices, Kubernetes, Redis, brokers, distributed caches, or other operationally expensive components.

## 4. Engineering principles

Apply these principles deliberately, not mechanically:

### Design and code quality
- SOLID: single responsibility, open/closed, Liskov substitution, interface segregation, dependency inversion.
- DRY: remove duplicated knowledge and policy; do not prematurely abstract coincidentally similar code.
- KISS and YAGNI: choose the simplest design that safely meets current requirements.
- Separation of concerns, high cohesion, low coupling, explicit contracts, composition over inheritance where appropriate.
- Favor immutability and deterministic behavior for document operations where practical.
- Make invalid states difficult to represent; validate at trust boundaries.
- Keep functions, modules, types, and interfaces cohesive and appropriately sized.
- Avoid premature generalization, speculative frameworks, god objects, hidden global state, and unnecessary indirection.

### Design patterns
Use patterns only when a concrete problem justifies them. Consider Strategy, Factory, Adapter, Facade, Command, State, Observer, Repository, Unit of Work, Decorator, Builder, and dependency injection when appropriate. Explain why a pattern helps and what simpler alternative was rejected. Do not create a pattern-shaped abstraction just to use its name.

### Architecture
Evaluate layered architecture, modular monolith, domain-driven design (DDD), hexagonal/ports-and-adapters architecture, clean architecture, CQRS, and event-driven architecture against actual complexity and change boundaries.

- Default to a modular monolith with explicit module boundaries.
- Use DDD concepts when domain language, invariants, and bounded contexts provide real value.
- Use ports and adapters where external systems or runtime boundaries need isolation and testability.
- Use domain events for meaningful domain facts; do not confuse them with UI callbacks.
- Use asynchronous messaging, CQRS, sagas, or an event bus only when requirements justify their consistency, delivery, retry, observability, and operational costs.
- Do not split deployable services without evidence such as independent scaling, ownership, isolation, or release needs.

### Design and architecture documentation
For meaningful changes, document the relevant subset of:
- Product requirements, user stories, workflows, and acceptance criteria.
- C4 context/container/component diagrams.
- HLD: major components, responsibilities, dependencies, data flow, trust boundaries, deployment shape, and trade-offs.
- LLD: modules, interfaces, types, state transitions, algorithms, validation, error behavior, and test seams.
- Sequence, state, data-flow, domain, ER, and deployment diagrams as useful.
- ADRs with context, decision, alternatives, consequences, and status.


## 4. Clean, secure, and modular code standards

These standards are mandatory for every implementation and code review. "Working" is not enough: code must be understandable, safe at its trust boundaries, cohesive, testable, and straightforward to change.

### Clean code
- Use names that communicate domain meaning and intent; avoid unexplained abbreviations and misleading names.
- Keep functions focused, short enough to understand, and at one meaningful level of abstraction.
- Make side effects visible. Prefer pure functions for calculations, transformations, and validation where practical.
- Avoid hidden mutation, magic numbers, boolean parameter traps, deeply nested conditionals, duplicated branches, and broad catch-all error handling.
- Use explicit, typed errors and actionable messages. Do not swallow errors or silently fall back in ways that hide defects.
- Keep formatting, linting, and language idioms consistent with the repository.
- Comments should explain why, invariants, constraints, or non-obvious trade-offs—not narrate obvious code.
- Remove dead code, stale TODOs, unused dependencies, debug output, and commented-out implementations.
- Do not optimize for fewer lines. Optimize for clarity, correctness, and maintainability.

### Secure code
- Identify whether input is trusted. Treat browser input, imports, files, persisted data, network responses, and third-party results as untrusted until validated.
- Validate type, structure, encoding, length, range, ownership, and semantic invariants at every relevant trust boundary.
- Use allowlists and safe APIs; avoid string-built SQL, shell commands, HTML, filesystem paths, or dynamic code execution.
- Encode output for its destination context. Avoid unsafe HTML/SVG insertion and unsafe URL schemes.
- Enforce authentication and resource-level authorization on the server; never trust a client-provided user or tenant ID.
- Apply least privilege, secure defaults, bounded resource use, safe error responses, and secret redaction.
- Keep dependencies minimal and review their provenance, advisories, maintenance, and licenses.
- Add tests for malicious, malformed, boundary, unauthorized, and resource-exhaustion inputs.
- Never claim code is secure merely because it passes lint, tests, or a dependency scanner. Record residual risks.

### Modular code
- Organize code around cohesive business capabilities and stable responsibilities, not arbitrary file size or technical fashion.
- Define explicit public interfaces and keep implementation details private.
- Keep dependency direction intentional: UI and infrastructure should depend on application/domain contracts, not leak into the core.
- Avoid circular dependencies, cross-module reach-through, shared mutable globals, and modules that know too much about one another.
- Put shared rules in one authoritative place when they represent the same invariant; do not create a generic shared module for unrelated helpers.
- Prefer composition and dependency injection at genuine boundaries; avoid unnecessary interfaces and wrapper layers.
- Keep modules independently testable and make their dependencies visible.
- Document module ownership, allowed dependencies, and data flow when boundaries become non-trivial.
- Refactor incrementally with tests; do not combine unrelated architecture rewrites with feature work.

### Code review questions
- Can another engineer understand the intent without asking the author?
- Does each function/module have a coherent responsibility?
- Are trust boundaries, validation, authorization, and resource limits explicit?
- Are errors handled without hiding failures or leaking sensitive details?
- Are dependencies and side effects visible and controlled?
- Is the change covered by meaningful tests, including negative and boundary cases?
- Does this introduce abstraction or architecture without a demonstrated need?
- Are docs, contracts, migrations, and rollback implications updated?

## 5. Security, privacy, and safety requirements

- Threat-model new trust boundaries and sensitive workflows before implementation.
- Consider STRIDE and OWASP guidance where applicable; map threats to mitigations and tests.
- Treat documents, JSON, text, images, fonts, SVG, templates, imports, and exports as untrusted.
- Never execute user-supplied JavaScript or arbitrary HTML.
- Validate server-side independently whenever a trusted API exists. Browser and WASM validation are defense-in-depth and user feedback, not authorization boundaries.
- Enforce authentication, authorization, tenant ownership, and deny-by-default behavior on the server.
- Prevent IDOR/BOLA, injection, XSS, CSRF, SSRF, path traversal, unsafe deserialization, and resource-exhaustion risks as applicable.
- Apply allowlists, content inspection, size/dimension/pixel/page/element limits, timeouts, concurrency limits, quotas, and output limits.
- Keep secrets out of source, logs, fixtures, and client bundles. Use least privilege and rotate credentials when exposed.
- Minimize personal data, document retention, telemetry, and log content. Define deletion and backup behavior before persistent user data is introduced.
- Review dependencies, licenses, advisories, and supply-chain risks.
- Security claims require evidence. Documentation alone does not mean a control is implemented.

## 6. Testing and quality engineering

Use a risk-based testing pyramid:
- Unit tests for domain rules, pure functions, validators, and algorithms.
- Component and integration tests for UI behavior and module boundaries.
- Contract and migration tests for serialized documents and API boundaries.
- Browser end-to-end tests for critical real user journeys.
- Security, fuzz, property-based, accessibility, performance, and resilience tests when risk warrants them.

Requirements:
- Test positive, negative, boundary, malformed, and regression cases.
- Keep shared fixtures for cross-language contracts.
- Test migrations from every supported persisted schema version.
- Test Rust, TypeScript, and WASM behavior for parity where they implement the same contract.
- Test actual export files, dimensions, content, and visual fidelity; distinguish geometry checks from visual proof.
- Test keyboard use, focus, labels, contrast, and screen-reader behavior; record manual audits honestly.
- Avoid brittle tests that assert implementation details rather than user-visible behavior or contracts.
- A passing type check is not a passing test suite. A green CI job is not a complete security audit.

## 7. Operations, reliability, and performance

- Design health checks, structured logs, useful metrics, and actionable error reporting when runtime services are introduced.
- Never log secrets or user document contents by default.
- Define service-level indicators and objectives only when there is a real deployed service and meaningful user expectation.
- Consider availability, latency, correctness, durability, recovery, backup/restore, rate limiting, abuse prevention, and incident response.
- Benchmark before optimizing. Record workload, hardware/runtime, sample size, methodology, and results.
- Bound CPU, memory, disk, image decode, render time, queue depth, and export size.
- Prefer graceful failure, cancellation, idempotent retries, and deterministic cleanup.
- Keep deployment and rollback procedures documented and tested.

## 8. Product, finance, and management lens

Before significant work, understand:
- Target user, problem, alternatives, value proposition, and willingness-to-pay hypothesis.
- MVP scope, prioritization, acceptance criteria, and measurable success metrics.
- Revenue model, pricing assumptions, payment costs, taxes/compliance questions, and support burden.
- COGS and variable costs per user/design/export; gross margin and contribution margin.
- Fixed operating expenses, break-even volume, cash-flow needs, and runway where relevant.
- Build-versus-buy, total cost of ownership, vendor lock-in, and opportunity cost.
- Risks, dependencies, milestones, owner, status, and rollback/contingency plan.

Do not invent financial performance or market validation. Label estimates and assumptions. Refer legal, tax, and regulated accounting decisions to qualified professionals.

## 9. Current technology boundaries

- Frontend: Nuxt, Vue, TypeScript; owns presentation, accessibility, browser interactions, and local integration.
- Shared core: Rust; framework-independent document contract, validation, geometry, and deterministic domain behavior; compile natively and to WASM.
- WASM: thin browser adapter; not a security boundary.
- API: Rust/Axum only when authentication, authorization, server persistence, quotas, or export orchestration are introduced.
- Persistence: PostgreSQL when durable server-side data is required; object storage only when durable assets require it.
- Initial rendering: controlled SVG generated from validated document data; export fidelity must be tested.
- Deployment: start with the simplest supportable modular-monolith topology.
- Keep dependencies and infrastructure proportional to real product needs.

## 10. Documentation and change management

Keep documentation discoverable and current:
- `AGENTS.md`: binding project rules and agent behavior.
- `SKILLS.md`: reusable role-based playbooks and practical checklists.
- `README.md`: product status, local setup, commands, current limitations.
- `next.md`: owner-facing product, engineering, security, operations, free/paid, finance, management roadmap and current execution queue.
- `docs/product/`: vision, personas, workflows, requirements, roadmap, metrics.
- `docs/architecture/`: HLD, LLD, C4, module boundaries, ADRs, data flows.
- `docs/security/`: threat models, security controls, privacy, release gates.
- `docs/testing/`: test strategy, test evidence, accessibility and performance plans.
- `docs/operations/`: deployment, observability, backups, recovery, incident response, runbooks.
- `docs/finance/`: pricing assumptions, unit economics, cost model, break-even analysis when useful.

Do not create empty documentation for appearance. Add the artifact when a decision, risk, or workflow makes it useful.

## 11. Pull request and release gates

Every PR must state:
- User/business problem and scope.
- Design and architecture approach, alternatives, and trade-offs.
- Security/privacy and resource-limit impact.
- Schema/API compatibility and migration impact.
- Tests run, exact commands, CI evidence, and tests not run.
- Dependency/license impact.
- Documentation and diagrams updated.
- Rollback or recovery considerations for risky changes.

Before a release:
- [ ] Acceptance criteria demonstrated.
- [ ] Required automated checks green.
- [ ] Manual checks and known gaps recorded.
- [ ] Security and privacy gates reviewed.
- [ ] Accessibility and export quality gates reviewed for the shipped workflows.
- [ ] Operational readiness and rollback are understood.
- [ ] Costs and business assumptions are documented where applicable.
- [ ] No unsupported production-ready, secure, compliant, or performance claims are made.

## 12. How to work with the owner

Explain in easy English, but retain correct professional terminology. Teach the reasoning: what we are doing, why, alternatives, trade-offs, risks, tests, and business impact. Keep the owner informed with concrete evidence and live links. Do not overwhelm one milestone with the entire future roadmap. Deliver the next smallest valuable increment, then verify it.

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
