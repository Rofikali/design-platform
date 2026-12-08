# Static candidate CSP integration

Status: prepared successor branch; no PR yet, no claim of current CI acceptance.

Base: PR #199 exact head 6c6943da816afde551a7e15fff21d51ad8457042. Prior diagnostic b2c95c4bd0dc09c4590014ac760ecf1fb6b7c0ac, run 48016480882, previously passed actual strict CSP in all three engines with two inline hashes. Reuse the reviewed script/hash collector and Node guard tests, not the old diagnostic application wholesale.

- Nuxt manifest hook disables speculative prefetch only in the static profile (legacy WASM remains unchanged). No script unsafe-inline/eval/wasm-unsafe-eval. Local script hashes are derived from generated HTML; an inventory and structural inspection are not a complete source/XSS audit.
- Static loopback fixture enforces headers on responses. Cross-browser positive observers guard initial page and completed template/PNG and multilingual import/export workflows. Negative probe blocks synthetic inline execution and reserved-domain external fetch with zero outbound request; capture bounded sanitized violation metadata. Existing exact validation-engine, JSON, PNG and network assertions remain.
- Generate detached headers after actual static build and upload only the candidate header file for review. Actual provider _headers packaging and artifact-bound verification are later tasks; no provider deployment or policy approval here. Inline styles remain allowed, privacy controls not yet integrated, no WASM permission added. Legacy mode unchanged.
- Review and reconcile after #199 integrates; do not open a competing PR or merge this successor without actual base, ledger registration, exact CI and integrated tests. Rollback: revert the bounded CSP changes; do not loosen policy to hide a failed test. No new paid services or C/Rust development.


**CSP candidate verification preparation:** #199 merged at fd86d91d358f567d3f2060708e4e0a7fd4361c80; verified identical tree to exact PR head 6c6943da816afde551a7e15fff21d51ad8457042. Reconcile successor ancestry without force push, preserve legacy behavior via early return in typed manifest hook, disable checkout credential persistence, scope temporary push CI to this CSP branch rather than obsolete static branch. Static integrated #199 job passed; other integrated checks pending at inspection. Run isolated CSP checks before PR, no production approval.
