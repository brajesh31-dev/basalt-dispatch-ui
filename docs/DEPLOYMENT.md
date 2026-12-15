# Deploy the static desk

GitHub Pages serves the verified static gallery at [the project homepage](https://brajesh31-dev.github.io/basalt-dispatch-ui/). It does not run a dispatcher service, upload processor, or API.

~~~sh
npm ci --ignore-scripts
npm test
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
~~~

Serve the generated folder, not just the root HTML. Direct instrument paths and the browser example depend on relative module resolution. The local version marker has no production SHA unless supplied by the hosted build; don't treat that marker as evidence that a deployment ran.

The Pages workflow checks the committed code, package installs, browser interactions and dependency audit before deploying. The published [version.json](https://brajesh31-dev.github.io/basalt-dispatch-ui/version.json) should identify the intended exact source. Open the root, the direct routes, and the example after a change. If a cache still has a different build, wait for the exact published version and verify file bytes rather than moving a release tag.

A Pages deployment isn't a package publish. Use the tag-specific archived bytes for a fixed install and follow [the release policy](../RELEASE.md) for a new authorized version.
