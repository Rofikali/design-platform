# Native-free static integration decision — 2026-12-08

Status: integration lane authorized; release NOT authorized.

## Verified evidence

- Canonical reference `338be1e6207b2f1bedf65c2fc1e53470c0f23dd0`: CI 48015224282, security audit 48015224329, development container 48015224241 successful. PR #189 merged at 95b4b1dbf54168c4e94b6d30a264c1ab76e6f19a; exact head aa5e1a8f68e96691fa38cc7c55de5fa905b5465f four workflows passed (47991800305, 47991800313, 47991800347, 47991800390). Runtime Node 22.23.5, Vue 3.5.47, Nuxt 4.7.1, pnpm 10.11.0. Main audit 2 low/5 moderate, zero high/critical, not zero advisories.
- Reconciled diagnostic b2c95c4bd0dc09c4590014ac760ecf1fb6b7c0ac: [run 48016480882](https://github.com/Rofikali/design-platform/actions/runs/48016480882), job 147306656924, passed 290 application tests, parent probes, full Chromium editor, three-browser CSP/privacy/export. Temporary candidate lock SHA-256 9136f46d247936140771ff38b9b12cc35070c8739a7be8424293ed44ca93e0a0, manifest adc27912eea45fd339d630e754942a5ae7cb1081ec8bb6c93a129036f4943ee8, artifact 16148340537. Zero reported production JS advisories. Static 15 files/300885 bytes, no maps, tree 787b2cff1ba5f7b7cb25c47e816ee071ca42cd76339a100ba6d190bcaed4f8d8; three HTML files/two script hashes, detached headers 33c7b2c6aa73800062dc4f931e4b7432ea879272e060f17b484fa334613e742d. Diagnostic-only; manifest contains diagnostic script, no approved release.
- Main and isolated branch intentionally differ. Do not merge diagnostic source wholesale.

## Ordered acceptance and PR boundaries

1. Recover actual candidate lock bytes from exact artifact or verified regenerated candidate; compare full dependency graph and direct versions against current main. Verify SHA, scoped readdir-glob minimatch 11.0.10 and node-forge 1.4.4, preserve tar 8.0.2. Major overrides outside declared ranges require explicit compatibility review; existing bounded parent test is not API equivalence. No hand-edited integrity or fabricated lock. Only then create dependency PR, register actual PR number under DP-STATIC-190 and regenerate seven docs. Exact protected CI and integrated main checks mandatory.
2. Introduce explicit static profile without replacing historical native validation or weakening tests. TypeScript validation remains real, truthful engine disclosure. Keep native product source and canonical legacy checks intact until a separate reviewed CI transition; no new C/Rust development. Existing required CI still invokes Rust and wasm-pack; ordinary protected PRs trigger those existing jobs. If owner later requires zero invocation anywhere, separate governance/protection transition is needed; never bypass checks.
3. Adopt verified privacy and CSP increments with real browser evidence; verify exact static artifact, security headers, licensing/notice and source-secret review. Inline styles and ordinary cross-tab storage concurrency remain residual risks. No claims of independent audit or full legal compliance.
4. Reviewed browser WASM later without new C/Rust compiler requirement. No fake WASM or change of validation semantics.
5. Actual provider account, free eligibility, physical device/print/AT, support and privacy acceptance, exact source/artifact approval, rollback, then distinct owner release authorization. No paid services, publication or new scheduler.

Governance-only reconciliation uses existing GOVERNANCE-EXEMPT route; all normal checks remain in force. Subsequent implementation PRs count against active feature's five-opened-PR cap. Self-review is documented as COMMENT, not independent approval. Rollback: revert this documentation/registry PR if needed; no code, workflows, lockfile, branch rules or deployment changed.
