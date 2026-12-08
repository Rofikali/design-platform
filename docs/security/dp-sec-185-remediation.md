# DP-SEC-185 — strict dependency audit remediation

Status: OPEN / diagnostic compatibility passed; protected PR integration pending, 2026-12-08. No security clearance, product change or deployment.

## Evidence and dependency paths

- [Issue #185](https://github.com/Rofikali/design-platform/issues/185), [#182 exact-head audit](https://github.com/Rofikali/design-platform/actions/runs/47986222658/job/147207329524), head aaa7f4148ea19c891b474537475cde05fd491639: 35 findings (3 low, 7 moderate, 24 high, 1 critical), exit 1.
- Frozen main lock: cross-spawn 7.0.6 via Nuxt devtools/execa; tar 7.5.23 via Nitro/nft/node-pre-gyp 2.0.3.
- [Nuxt update #184](https://github.com/Rofikali/design-platform/pull/184), exact head d68890b43599f4c2eae89c66815a9896cbc08f20: resolves cross-spawn 7.1.2 and tar 7.5.24; its [audit](https://github.com/Rofikali/design-platform/actions/runs/47304083901/job/144942557547) still failed (26 findings, 18 high). Its Nuxt, Rust, browser and devcontainer checks passed at that head, but governance failed. Different audit dates prevent attributing every count difference to the upgrade.
- [Main ruleset](https://github.com/Rofikali/design-platform/rules/27873430) active: strict up-to-date checks, resolved threads, zero mandatory approvals. Required jobs: Milestone documentation sync, Rust core, Nuxt frontend, Production JavaScript dependency audit, Rust dependency audit. Preserve additional applicable cross-browser/devcontainer checks too.
- #118 historical picomatch case remains separate. Do not infer actual browser exploitability from build dependency presence, or waive a required audit on that basis.

## Isolated experiment and recovery

[Diagnostic branch](https://github.com/Rofikali/design-platform/tree/diagnostics/dp-sec-185-tar-20261208) is based on the exact #184 head, not main. [Run 47987037198](https://github.com/Rofikali/design-platform/actions/runs/47987037198) inspects registry constraints, experiments with a scoped node-pre-gyp>tar 8.0.2 override, regenerates the lock with pinned pnpm and disabled lifecycle scripts, runs strict production audit and uploads candidate manifests for review. The first run used read-only contents permissions, a branch-only push trigger, ten-minute timeout and three-day artifact retention; the subsequent compatibility run extends the timeout to 35 minutes. Do not merge the diagnostic workflow or branch. The major override is outside the parent's declared range; the first audit experiment alone cannot authorize merging. Prefer a compatible upstream parent upgrade if available.

## Acceptance and ordering

1. Record registry dependencies/engines, audit report, lock diff and candidate SHA; verify no unintended packages or integrity changes. Check all high/critical advisories including any newly returned.
2. Prefer a compatible upstream Nuxt/transitive upgrade. Only if justified, evaluate narrowly scoped override and parent API changes; test dependency install with frozen candidate lock. No hand-edited integrity or audit exceptions.
3. Integrate a validated manifest/lockfile candidate into a correctly governed remediation PR. Do not merge #184 just because some checks passed, and do not put manifests into a governance exemption. Existing #182 is now explicitly re-scoped and registered under DP-SEC-185, so the same protected PR can fix the circular security/governance dependency without duplicate PRs or exemptions.
4. Re-run strict production JS and Rust audits, typecheck, Vitest, actual WASM/editor browser, cross-browser export, devcontainer and production Docker build. Review exact head and integration main before marking fixed.
5. Retain manual accessibility #82, physical print #85 and release authorization. No paid infrastructure.

No local build was run in this continuation; hosted diagnostics are not protected PR/main proof.

## Verified compatibility and candidate integration (2026-12-08)

[Run 47987410302](https://github.com/Rofikali/design-platform/actions/runs/47987410302) completed successfully: strict production audit reports 2 low, 5 moderate, zero high/critical; frozen install, actual parent tar API resolution, WASM build, typecheck, 26 test files / 287 tests, WASM smoke, real editor import/export and three-browser export all passed. Registry reports latest node-pre-gyp 2.0.3 declares tar ^7.4.0; tar 8.0.2 requires Node >=22. The tested parent-scoped override is an explicit compatibility risk until upstream supports tar 8; remove it only after a verified compatible upstream fix, not by weakening audit. Existing CI/Docker use Node 22.14.0. Parent API probe and application tests do not exhaust every native package extraction path.

Candidate files reconstructed by applying the CI-logged generated diff to exact #184 source, matching the logged old/new Git blob identifiers; full resulting blob IDs: package.json `8dae53e934b657c8928c47944afc852147a77b4c`, lock `e1a2080dec924a318deae8e5697974907576e4d7`. No fabricated integrity strings or hand-resolved dependency versions. See [artifact](https://github.com/Rofikali/design-platform/actions/runs/47987410302/artifacts/16134952932). The diagnostic workflow is excluded from #182. Candidate changes are limited to web manifests/lock in addition to the existing governance work. Keep #184 open until #182 merges and exact main includes its Nuxt update; then reconcile as superseded if applicable. Keep #118 and manual release gates open until independently verified.

## Rust audit remediation and residual security tracking (2026-12-08)

Prior protected head `1f9a54daa4630eed83ab878aa691abfb702e2e98` passed CI (including production Docker), development container, three-browser exports and strict JS audit; [Rust audit job](https://github.com/Rofikali/design-platform/actions/runs/47988225621/job/147213809890) failed on serde_json 1.0.154, RUSTSEC-2026-0649 and RUSTSEC-2026-0650, both reporting patched floor 1.0.157. [Diagnostic run 47988828991](https://github.com/Rofikali/design-platform/actions/runs/47988828991) ran `cargo update -p serde_json --precise 1.0.157`, generated Cargo.lock, verified crate MSRV 1.71 within workspace declaration 1.80, and passed formatting, 40 workspace tests, Clippy and WASM target check. Only version and registry checksum changed. Downloaded artifact SHA-256 `c1b1b28c3f2e835aa0962258e515cc738dcc2f3271b96d1674ffcf97be36236f`; lock SHA-256 `087cc8e13d663a2b157eed4c4db89f4674ca7d2dfbb83605bae25fae3c27bb10`, Git blob `7e8d521412a2ae4f0208ff158ecd0ba29c675a3e`. Reconstructed exact logged delta and verified full blob against artifact. No Rust source or required workflow changes. Diagnostic did not run the strict Rust audit; protected CI must rerun.

[Exact candidate archive/residual audit](https://github.com/Rofikali/design-platform/actions/runs/47988603300) passed parent-resolved tar create/list/extract, exact lock digests and strict JS audit. Seven lower-severity advisories in minimatch/node-forge and temporary major override tracked separately in [#186](https://github.com/Rofikali/design-platform/issues/186). Picomatch still present at 2.3.2/4.0.7; absent from returned advisory JSON, not proven patched; #118 remains open. Do not close #185 until exact-head checks and integrated main verification pass. No deployment or release clearance.
