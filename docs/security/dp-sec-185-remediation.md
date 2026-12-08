# DP-SEC-185 — strict dependency audit remediation

Status: OPEN / experimental resolution in progress, 2026-12-08. No security clearance, product change or deployment.

## Evidence and dependency paths

- [Issue #185](https://github.com/Rofikali/design-platform/issues/185), [#182 exact-head audit](https://github.com/Rofikali/design-platform/actions/runs/47986222658/job/147207329524), head aaa7f4148ea19c891b474537475cde05fd491639: 35 findings (3 low, 7 moderate, 24 high, 1 critical), exit 1.
- Frozen main lock: cross-spawn 7.0.6 via Nuxt devtools/execa; tar 7.5.23 via Nitro/nft/node-pre-gyp 2.0.3.
- [Nuxt update #184](https://github.com/Rofikali/design-platform/pull/184), exact head d68890b43599f4c2eae89c66815a9896cbc08f20: resolves cross-spawn 7.1.2 and tar 7.5.24; its [audit](https://github.com/Rofikali/design-platform/actions/runs/47304083901/job/144942557547) still failed (26 findings, 18 high). Its Nuxt, Rust, browser and devcontainer checks passed at that head, but governance failed. Different audit dates prevent attributing every count difference to the upgrade.
- [Main ruleset](https://github.com/Rofikali/design-platform/rules/27873430) active: strict up-to-date checks, resolved threads, zero mandatory approvals. Required jobs: Milestone documentation sync, Rust core, Nuxt frontend, Production JavaScript dependency audit, Rust dependency audit. Preserve additional applicable cross-browser/devcontainer checks too.
- #118 historical picomatch case remains separate. Do not infer actual browser exploitability from build dependency presence, or waive a required audit on that basis.

## Isolated experiment and recovery

[Diagnostic branch](https://github.com/Rofikali/design-platform/tree/diagnostics/dp-sec-185-tar-20261208) is based on the exact #184 head, not main. [Run 47987037198](https://github.com/Rofikali/design-platform/actions/runs/47987037198) inspects registry constraints, experiments with a scoped node-pre-gyp>tar 8.0.2 override, regenerates the lock with pinned pnpm and disabled lifecycle scripts, runs strict production audit and uploads candidate manifests for review. It uses read-only contents permissions, a branch-only push trigger, ten-minute timeout and three-day artifact retention. Do not merge the diagnostic workflow or branch. The major override may break the parent package API; the experiment is not a compatibility test and cannot authorize merging. Prefer a compatible upstream parent upgrade if available.

## Acceptance and ordering

1. Record registry dependencies/engines, audit report, lock diff and candidate SHA; verify no unintended packages or integrity changes. Check all high/critical advisories including any newly returned.
2. Prefer a compatible upstream Nuxt/transitive upgrade. Only if justified, evaluate narrowly scoped override and parent API changes; test dependency install with frozen candidate lock. No hand-edited integrity or audit exceptions.
3. Integrate a validated manifest/lockfile candidate into a correctly governed remediation PR. Do not merge #184 just because some checks passed, and do not put manifests into #182's governance exemption. Resolve the governance/security sequencing explicitly without bypassing main protections.
4. Re-run strict production JS and Rust audits, typecheck, Vitest, actual WASM/editor browser, cross-browser export, devcontainer and production Docker build. Review exact head and integration main before marking fixed.
5. Retain manual accessibility #82, physical print #85 and release authorization. No paid infrastructure.

Local environment check: Node v22.16.0 present; pnpm unavailable and DNS to GitHub/npm registry failed. No local dependency installation or build was run. Hosted experiment is an independent diagnostic, not local proof.
