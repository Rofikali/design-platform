# Acceptance-driven feature delivery and historical ledger

**2026-12-08 — Acceptance-driven delivery policy (effective only after this change merges):** The earlier five-opened-PR ceiling is superseded. All prior PR IDs remain assigned to the original feature, including abandoned and duplicate attempts. The canonical active feature and generated record govern work; reuse existing open PR, document acceptance gaps, exact-head and integration checks, resolve review threads and stop at verified acceptance or a real blocker. No paid service, new C/Rust development, publication or protection relaxation authorized. Older cap language below is historical, not operative.

## Current rules

- One stable feature ID per customer outcome. Before mutation inspect live main, current feature, open PRs across contributors, existing branches, exact evidence and blockers. Adopt the existing eligible PR rather than opening duplicate work. A real new bounded slice may use a new PR; no fixed count.
- Every actual opened feature PR, including failed, abandoned, diagnostic and duplicate attempts, remains assigned to its original feature in milestone-record.json. Never reset, delete, reorder or reassign entries. Register the actual number, never a prediction; regenerate seven sections. The gate compares the base record with the candidate in PR CI, preserving all previously registered feature IDs and ordered PR history. It cannot discover omitted GitHub PRs by itself; live history reconciliation remains mandatory.
- Active feature changes require a justified recorded decision. Completion means tested acceptance, not number of PRs. Close DONE only with relevant evidence; PARTIAL/BLOCKED with concrete residual gaps, reason and next eligible work. Reactivate the same ID only through explicit reviewed governance; retain history. Historical CLOSED_LEGACY work is not automatically reopened.
- Use bounded acceptance criteria, hypothesis, test evidence, risk and rollback. After two consecutive attempts without progress, diagnose and change the approach or document the blocker; do not endlessly repeat CI or paperwork. No forced abandonment merely due to PR count.
- Preserve Feature-ID, actual PR registration, single active feature, governance-only path allowlist, bot maintenance restriction, strict CI/security audits, actual review thread resolution, branch protections, exact head and integrated verification, zero mandatory human approval policy with documented self-review (not independent approval).
- Financial target zero unapproved spend; track resource costs and customer value. No new C/Rust development, scheduler, deployment or publication under this policy.
- DP-STATIC-190 resumes original ID with #191, #192, #193, #195, #196 preserved; #195 canonical dependency fix merged, full CI and audit zero at observation; static profile remains unintegrated. Vector lane returns to PLANNED, no opened implementation PR. No repeat of the dependency PR.
- Rollback: revert governance change before new attempts or perform a reviewed migration retaining every later PR if already opened. Never revert in a way that loses history or falsely marks completion.

## Historical policy (superseded)

The previous policy established on 2026-11-21 limited opened feature PRs to five. Its dated evidence and outcomes remain preserved in Git history and the ledger. It was not a security or branch-protection requirement; this reviewed change replaces the numerical ceiling with acceptance and historical identity controls.

## Integration evidence

PR #197 merged at 80fad7881b630e82dc59172ce794ff504b7e7e3b; both integrated main workflows 48022830243 and 48022830067 succeeded. PR #198 was retargeted to main after verification. Main's tree is identical to the earlier #197 branch head (comparison reports zero changed paths). This synchronization commit brings that exact current main into the PR ancestry, preserving all history and requiring fresh CI on the new exact head. Prior stacked CI is historical, not a substitute for retargeted acceptance.
