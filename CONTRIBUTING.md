# Contributing to Basalt Dispatch UI

Basalt Dispatch is three browser-only demonstration instruments. A contribution should improve a real input case, a clear installation path, the original desk's accessibility, or specific verification evidence. Start with the [public API](docs/API.md) and [engineering map](docs/ARCHITECTURE.md), then test the isolated instrument as well as the gallery.

## Reproduce first

Name the demo or package version and the exact interaction. For a routing problem, report the stable tag, original rack, proposed rack, whether you committed it, what changed, and where keyboard focus went. For a code problem preserve leading zeros in examples. For a batch problem give the group size and expected whole groups and remainder. Use only fictional sample tags and labels.

A missing travel animation is not necessarily a routing error. The committed state and event precede docking art; reduced motion deliberately skips travel. If a result differs only in the deployed version, compare exact Pages and module versions before changing calculations.

## Run the code and checks

~~~sh
npm ci --ignore-scripts
npm test
npm run build
node scripts/check-docs.mjs
CHROMIUM_BIN=/path/to/chromium npm run test:browser
~~~

Use Node 22 or newer, match Node 24 for hosted verification, and use your actual browser executable. The tests use local synthetic inputs and the generated Pages output. For package troubleshooting install the standalone archive in a clean consumer rather than importing the source umbrella and assuming only one tag registered.

## Review invariants

- Cancel, Escape, and same-rack moves must leave all assignments unchanged and not emit a route event. A successful move changes one ID. Undo restores the last committed rack once.
- For the code check, preserve digits as text and do not treat the illustrative stripe pattern as a real barcode. Differentiate "expected digit shown" from "submitted digit matched."
- Preserve every one of the twelve items in the division, including the partial last group. Do not hide a remainder just because a complete group looks neater.
- Keep active controls and results reachable without visual animation. Compare normal and reduced motion, keyboard and a narrow touch layout.
- Preserve original source and artwork rights; explain any new visual assets, public API change, or extra install step before merging.

Use one changed file per meaningful commit. Include actual test results and a short description of the behavior, not just a screenshot. See [support](SUPPORT.md), [code of conduct](CODE_OF_CONDUCT.md), [private security reports](SECURITY.md), and [release evidence](RELEASE.md). A contribution to main does not authorize moving a stable tag.
