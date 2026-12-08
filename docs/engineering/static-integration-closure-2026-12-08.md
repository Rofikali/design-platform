# Static integration — partial closure and PR accounting

**2026-12-08 — Acceptance-driven delivery policy (effective only after this change merges):** The earlier five-opened-PR ceiling is superseded. All prior PR IDs remain assigned to the original feature, including abandoned and duplicate attempts. The canonical active feature and generated record govern work; reuse existing open PR, document acceptance gaps, exact-head and integration checks, resolve review threads and stop at verified acceptance or a real blocker. No paid service, new C/Rust development, publication or protection relaxation authorized. Older cap language below is historical, not operative.

Reference main b0fcdf08c9314f8d77e446c6bda93db12eeb8f07. PR #195 exact head 55c110a71b5f200a5bab349d0dd0389172046ef3: workflows 48020017045, 48020016968, 48020016969, 48020017244 all passed (7 jobs). Integrated main workflows 48020947180, 48020947090, 48020947040 all passed (6 jobs). Integrated JS audit job 147321602611 reported no known vulnerabilities and parent probe resolved minimatch 11.0.10. Canonical dependency lock equals the reviewed #196 lock byte-for-byte; recovered artifact lock SHA-256 9136f46d247936140771ff38b9b12cc35070c8739a7be8424293ed44ca93e0a0. Existing scoped minimatch and tar major overrides remain risks, not full compatibility certification.

| PR | Actual outcome |
| --- | --- |
| #191 | Original static diagnostic, closed without merge; branch 3c723b442714affd2f9e3628185645218d0051d4 retained |
| #192 | Lock capture diagnostic, closed without merge; head 96a65aa675eaf6c603c28dc215aff616fb57c92a retained |
| #193 | Reconciled diagnostic, closed without merge; head b2c95c4bd0dc09c4590014ac760ecf1fb6b7c0ac retained |
| #195 | Dependency remediation merged and verified |
| #196 | Duplicate remediation, closed without merge; head 5b6ce81f2c866cc585b2b8f443a3a7f08fc21a71 retained |

All opened PRs count regardless of merge, placeholder declaration or diagnostic intent. DP-STATIC-190 exhausted 5/5 and closes PARTIAL. #194 was governance-only, not a product feature PR. Static profile, CSP and privacy production integration, reviewed browser WASM and publication remain outstanding. Do not relabel the same unfinished outcome or open a sixth feature PR. Revisit only through explicit separately reviewed governance change, not a silent cap exception. Select the existing distinct vector geometry outcome, with its own existing registry identity and acceptance criteria. No new C/Rust development; if schema parity cannot be maintained without it, block instead of weakening tests. Required legacy CI may still invoke Rust. No deployment, new scheduler, spend or claim of independent certification.

Governance PR is documentation/registry-only, existing exempt path, all required CI retained. Rollback by reverting registry/docs PR; do not reopen obsolete diagnostics automatically. Future work must first inspect all open PRs using actual PR search and canonical main, then adopt eligible work; avoid parallel duplicates.
