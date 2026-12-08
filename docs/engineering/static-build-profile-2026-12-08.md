# DP-STATIC-190-02 — Explicit static validation and build profile

Candidate only, not publication authority. Governance #198 merged at de70388e7d01d293d60e6ae630cc5b67bd382d82; fresh integrated checks pending at preparation. Prior #195 dependency lock exact SHA-256 9136f46d247936140771ff38b9b12cc35070c8739a7be8424293ed44ca93e0a0, zero reported advisories at observation. Reuse diagnostic evidence run 48016480882, not a wholesale branch merge.

## Design and acceptance

- Build-time alias selected by DP_BUILD_PROFILE (legacy default, static explicit, unknown values fail). Existing native loader bodies moved unchanged in behavior into legacy module; static adapter explicitly returns unavailable, existing shared TypeScript validation remains real, no fake WASM. Nuxt and Vitest use same selector. Legacy protected CI retains WASM import/export and browser requirements. No new C or Rust source.
- pnpm run build:static invokes Nuxt generate without build lifecycle hooks, pins Node 22.23.5 / pnpm 10.11.0 and canonical lock digest, refuses generated native adapter or source maps, inventories actual public tree. Clean workspace required; never delete existing generated files automatically. Static output still not production approved.
- Shared browser drivers default to original legacy behavior; explicit --static selects static generation, loopback static-only server and TypeScript engine assertions. Full existing editor/PNG/PDF and multilingual cross-browser regression retained; separate static CI frozen install ignores lifecycle scripts, tests guards, checks TypeScript, browser suites, artifact and fresh audit. The legacy jobs still invoke historical native builds; no existing required check removed.
- This increment does not introduce the opt-in storage privacy or CSP deployment headers. Those remain separately scoped acceptance tasks; current local autosave behavior unchanged. Static server is a test fixture only, never a production server. Actual artifact source/size/tree and exact CI results pending.
- Unknown profile, lock drift and unexpected generated WASM fail closed. Native dependency/toolchain binaries may still be present; native-free refers to project's C/Rust compilation, not the OS/browser. TypeScript validation parity requires actual tests, not a claim of equivalence.
- No provider config, credentials, production deployment, or paid services. Rollback by reverting bounded change and preserving existing native profile; never erase user data. Review full PR diff and current main before opening, register actual PR number and regenerate seven docs; exact-head/integrated verification required.



## Profile-aware multilingual regression correction

Exact head 383f8ae9a0edc9730c4f8a9a58b08d947fd93a7b: all seven legacy jobs passed (runs 48025938310, 48025938129, 48025938159, 48025938231). Static run 48025938149/job 147338474064 passed six Node guard tests, 287 application tests, full Chromium TypeScript editor regression, two Chromium PNG exports (2400x1000 and 1588x2246, reference comparisons zero differing pixels); multilingual import test timed out at line 147 after saved v8 text matched because it still required legacy WASM status. Firefox/WebKit static and final audit evidence not reached. Correct both multilingual import/export expected status assertions using explicit test mode, preserve exact legacy expectations, retain saved-content/DOM/JSON/PNG/ink/network assertions, add bounded fixture status diagnostics. New exact-head CI pending.
