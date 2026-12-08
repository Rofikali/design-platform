# Owner authorization and evidence-driven delivery

**2026-12-08 — Acceptance-driven delivery policy (effective only after this change merges):** The earlier five-opened-PR ceiling is superseded. All prior PR IDs remain assigned to the original feature, including abandoned and duplicate attempts. The canonical active feature and generated record govern work; reuse existing open PR, document acceptance gaps, exact-head and integration checks, resolve review threads and stop at verified acceptance or a real blocker. No paid service, new C/Rust development, publication or protection relaxation authorized. Older cap language below is historical, not operative.

**Decision record — 2026-12-08.** In the Design Platform continuation, the owner expressly authorized repository create, read, update, modify and delete operations and requested multidisciplinary engineering and documentation. This is owner-provided authorization, not proof of independent audit, professional certification, legal status or delegated third-party account access.

## Authorization boundary

- Scope: this repository's files, branches, pull requests, issues and maintenance within actual connector permissions. Read current state before mutation, use exact SHA leases, prefer bounded PRs, retain useful history and audit evidence. Delete only when justified, scoped and verified; no unnecessary destructive operations.
- Existing branch protection, feature registry, five-opened-PR cap, strict security tests, review-thread resolution and exact-head/integration verification remain in force. Zero mandatory human approvals is not permission to bypass required checks. Self-review is not independent approval.
- Do not publish/deploy, change repository visibility, purchase services, expose credentials, disable audit or weaken branch protections on this general repository authorization. Release, financial commitment and external-service authorization remain distinct.
- Do not introduce new C or Rust application development without a separate architectural decision; preserve existing WASM validation and maintain security of its locked dependencies. No blanket deletion of native code or existing tests. Prefer bounded TypeScript/Vue changes with parity where existing schemas require WASM.

## Engineering and business review lenses

| Lens | Decision/acceptance |
| --- | --- |
| L1-L2 implementation | Small deterministic changes, typed contracts, explicit tests, no duplicate functionality. |
| L3-L4 subsystem | Schema compatibility, dependency boundaries, render/validation parity, resource bounds and rollback. |
| L5-L7 architecture | Stable ADRs, observable evidence, reusable capabilities, avoid premature service complexity; challenge hypotheses with measurements. |
| Security (CISSP-informed) | Least privilege, untrusted input validation, strict locked audits, privacy, incident evidence, residual risk tracking; no certification claim. |
| Network (CCIE-informed) | Static local application, TLS and correct cache/MIME policies in eventual hosting, minimize egress and attack surface; no unapproved network changes. |
| Linux/SRE | Pinned toolchain, frozen dependency installs, reproducible Docker and static build, health/failure diagnostics, rollback and artifact integrity. |
| CA/finance | Zero new approved expenditure; track hosting and CI usage, future domain and support costs separately; distinguish revenue from profit; no accounting/legal certification. |
| MBA/management | Prioritize teachers, schools, printing and small retailers; validate task completion, demand and usability before monetization or expanding infrastructure. |

## Current delivery checkpoint

PR #182 merged at `89c108543b84eb54ef89f13220620d1982491cbc` after all seven protected/applicable checks passed on head ee69f20c97cd76b592c670f240fd4039b282af6c. Verify main CI [47990795640](https://github.com/Rofikali/design-platform/actions/runs/47990795640), audit [47990795620](https://github.com/Rofikali/design-platform/actions/runs/47990795620), devcontainer [47990795534](https://github.com/Rofikali/design-platform/actions/runs/47990795534). All six applicable integrated main jobs passed; scoped #185 closed. Cross-browser passed on exact PR head; do not invent a main run. Main dependency blob IDs match tested candidate. Issue #185 was closed only after integrated verification.

Sequence: finish P0 main verification, then #187 supported runtime alignment, then bounded vector geometry/shape specification, precision tools, object management, exam and banner workflows, static release acceptance. #186 residual audit and temporary override, #118 historical picomatch, #82 manual accessibility, #85 physical print remain independent. Dependency PR #184 is already closed without merge; verified its Nuxt 4.7.1 update is present on main. Diagnostic PR #188 closed without merge, evidence branch retained. Review #180/#183 independently against current base.

## Static website feasibility and financial gate

[Diagnostic 47989659362](https://github.com/Rofikali/design-platform/actions/runs/47989659362) against 524548cb produced 17 files, 689261 bytes, maximum file 387300 bytes, one valid WASM. Chromium mounted the static-only editor, created a rectangle, downloaded JSON and PNG; no external HTTP requests or page errors observed during that test. No server application needed for tested flow, not proof of every feature, full offline reload, print, accessibility, CSP, licensing or provider eligibility.

Target: GitHub Actions build and verified `.output/public` artifact -> approved static-assets publication (Cloudflare Workers Free as proposed). Before publication validate exact candidate under supported Node, static browser regression, WASM MIME, safe response headers and routing, no secret in artifact, immutable asset/cache and rollback, actual provider account entitlements and owner approval. No new backend, database, Redis or paid VPS proposed. CI/hosting usage may still be subject to account quotas; no actual billing claim.

[Runtime diagnostic 47990910296](https://github.com/Rofikali/design-platform/actions/runs/47990910296) is isolated from production and required PR CI. It passed on official Node 22.23.5 Jod (2026-11-11), image availability, engine-strict frozen install, strict audit, 287 frontend tests, WASM/editor and static generation. PR #189 pins that version in .node-version and CI, Docker production/development bases by verified index digest, and adds a drift guard. Docker builds on new pins and protected exact-head/main checks remain pending. Do not dynamically select production versions. No deployment.

## Continuation contract

When owner says "go ahead", inspect live repository and canonical registry, adopt an existing eligible PR, execute compatible tasks in the current session, validate evidence and reconcile docs. Report actual changes, tests, failures, costs/assumptions and next action; no fabricated progress or background work. Do not claim a feature accepted because its PR merged. This decision does not authorize a new scheduled task.
