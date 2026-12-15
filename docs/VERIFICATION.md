# Verification

Use Node 22 or newer locally; GitHub's Pages workflow uses Node 24. Build before browser testing because the Chromium script serves the exact static artifact structure, not the repository root.

~~~sh
npm ci --ignore-scripts
npm test
node scripts/check-docs.mjs
npm run build
CHROMIUM_BIN=/path/to/chromium npm run test:browser
npm audit --audit-level=high
~~~

| Gate | Evidence |
| --- | --- |
| Package and source tests | Umbrella and three component archives install offline and register only their declared tags. The metadata entries and canonical source agree. |
| Desktop browser | Keyboard review and cancel, same-rack no-op, one commit and one undo, focus restoration, real SVG state sampling, code arithmetic and fixed grouping. |
| Phone-width browser | 390 px emulated touch and reduced motion; same final routing state without the animated travel. |
| Live integration example | Host sees no edit for a discarded review, updates on commit and returns to the prior rack on Undo. |
| Dependencies and source security | Exact audit, CodeQL, history secret and tracked source malware workflow results, plus native dashboard findings. |
| Deployment and stable downloads | Live Pages SHA and served bytes versus the exact candidate. Tagged archive SHA-256, package installation and the CDN's tagged bytes are separate evidence. |

The code examples use fictional IDs and digits. Chromium checks do not certify every physical phone, assistive technology or graphics engine. Don't mark the repo complete just because a job is green on a different commit. See [deployment](DEPLOYMENT.md) and [release gates](../RELEASE.md).
