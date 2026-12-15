# Installation

Choose the [live gallery](https://brajesh31-dev.github.io/basalt-dispatch-ui/), a standalone browser module or a pinned package. The moving gallery preview is not proof of a package version. The [v1.0.0 release](https://github.com/brajesh31-dev/basalt-dispatch-ui/releases/tag/v1.0.0) is the fixed reference for checksums and archive names.

## Direct browser use

Serve a checkout over HTTP, then open the gallery or the appropriate directory. Source paths are `dispatch-routes/dispatch-routes.js`, `code-check/code-check.js`, and `batch-divider/batch-divider.js`. Import one designated browser module and use its matching tag. Don't execute custom-element definitions in an SSR process.

~~~sh
python3 -m http.server 8080 --bind 127.0.0.1
~~~

## GitHub Packages

Configure only `@brajesh31-dev` for GitHub Packages:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Authenticate using a read-only package credential and keep it outside Git and client-side code. Install exactly the scope and version you need:

~~~sh
npm install @brajesh31-dev/basalt-dispatch-ui-dispatch-routes@1.0.0
# or: npm install @brajesh31-dev/basalt-dispatch-ui@1.0.0
~~~

The other individual packages end in `-code-check` and `-batch-divider`. The umbrella subpaths are `/routes`, `/code`, and `/divider`; they load one registration path while installing the whole umbrella archive. See [API contracts](docs/API.md) for event names and state.

## Offline archives

Download the chosen npm-format file and its SHA256SUMS from the same tag. Validate the exact filename's checksum, then install the local file using `npm install --offline --ignore-scripts ./ARCHIVE.tgz` in your existing npm consumer. The library requires no runtime dependency fetch. Use Node >=22 for development tests and packaging; hosted checks use Node 24.

A GitHub repository, GitHub Package, Pages artifact, and public npmjs.com entry are different channels. This guide claims no public npm publication. See [QUICKSTART.md](QUICKSTART.md) or [release checks](RELEASE.md).
