![Basalt Dispatch enamel ledger with luminous carrier stripes](docs/hero.svg)

# Basalt Dispatch UI

Three independent browser controls from an imagined dispatch desk. Edit one tag’s destination without duplicating the tag, check the arithmetic digit of a label, and visualize how twelve items divide into batches. The black enamel art, barcode stripes and docking choreography are original SVG and code, with no runtime assets.

[![Pages and browser verification](https://github.com/brajesh31-dev/basalt-dispatch-ui/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/basalt-dispatch-ui/actions/workflows/pages.yml) [![CodeQL](https://github.com/brajesh31-dev/basalt-dispatch-ui/actions/workflows/codeql.yml/badge.svg)](https://github.com/brajesh31-dev/basalt-dispatch-ui/actions/workflows/codeql.yml) [![MIT license](https://img.shields.io/badge/License-MIT-84976e)](LICENSE)

[Live gallery](https://brajesh31-dev.github.io/basalt-dispatch-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release guide](RELEASE.md) · [v1.0.0 downloads](https://github.com/brajesh31-dev/basalt-dispatch-ui/releases/tag/v1.0.0) · [GitHub Packages](https://github.com/brajesh31-dev/basalt-dispatch-ui/packages)

## Contents

- [Tools](#tools)
- [Quickstart](#quickstart)
- [Install from GitHub Packages](#install-from-github-packages)
- [State, motion and integration](#state-motion-and-integration)
- [Project handbook](#project-handbook)
- [Artwork notice](NOTICE)

## Tools

| Tool | Standalone entry | Package identity |
| --- | --- | --- |
| Dispatch routes | [Live dispatch routes](https://brajesh31-dev.github.io/basalt-dispatch-ui/dispatch-routes/) · [Guide](dispatch-routes/README.md) | `@brajesh31-dev/basalt-dispatch-ui-dispatch-routes` |
| Code check | [Live code check](https://brajesh31-dev.github.io/basalt-dispatch-ui/code-check/) · [Guide](code-check/README.md) | `@brajesh31-dev/basalt-dispatch-ui-code-check` |
| Batch divider | [Live batch divider](https://brajesh31-dev.github.io/basalt-dispatch-ui/batch-divider/) · [Guide](batch-divider/README.md) | `@brajesh31-dev/basalt-dispatch-ui-batch-divider` |

Try these short, reproducible cases:

- **Dispatch Routes:** propose moving DX-091 from Rack A to B. Cancel to keep Rack A, then commit the same proposed move to update just one assignment. Undo restores Rack A once.
- **Code Check:** submit `0123456` to discover the expected digit 5. Submit `01234565` to verify a match. The leading zero belongs to the label string.
- **Batch Divider:** select 5 for two full groups of five and two remaining. Moving to 7 shows one full group and five remaining. The grid still represents exactly twelve tags.

## Quickstart

Serve the root with `python3 -m http.server 8080 --bind 127.0.0.1` and open `http://localhost:8080/`. Select Reassign to review another rack; the item stays put until Commit. Cancel or Escape discards a review. Undo reverses the last committed move. After a commit the carrier unlocks, travels, and docks with a brief highlight. Reduced motion preserves the same exact assignment without the travel or flare.

```html
<script type="module" src="./dispatch-routes/dispatch-routes.js"></script>
<basalt-routes></basalt-routes>
```

Pack one component with `npm pack ./dispatch-routes` and install the archive in a local consumer. Local packing does not verify a hosted version. [API](docs/API.md) · [Verification](docs/VERIFICATION.md) · [Accessibility](ACCESSIBILITY.md) · [Integration index](llms.txt).

## Install from GitHub Packages

Authenticate the `@brajesh31-dev` scope for GitHub Packages and select the entry you use:

~~~sh
npm install @brajesh31-dev/basalt-dispatch-ui-dispatch-routes@1.0.0
npm install @brajesh31-dev/basalt-dispatch-ui-code-check@1.0.0
npm install @brajesh31-dev/basalt-dispatch-ui-batch-divider@1.0.0
~~~

The alternative umbrella is `@brajesh31-dev/basalt-dispatch-ui`. Register modules in the browser. This channel is separate from public npm.

## State, motion and integration

```mermaid
flowchart LR
    I["Choose a destination"] --> R["Review; keep the current assignment"]
    R -->|Cancel| N["Keep prior state"]
    R -->|Commit| C["Change exactly one tag and emit the event"]
    C --> D["Unlock, travel, dock or settle immediately"]
    C --> U["Undo the last move once"]
```

The carrier animation begins after the host can read the committed change. The [live host example](https://brajesh31-dev.github.io/basalt-dispatch-ui/examples/vanilla-js/) demonstrates that distinction: cancel leaves the companion form field alone, commit updates it, and undo restores it. Use it under reduced motion to confirm the same result without depending on the illuminated path.

For Code Check, an accepted seven-digit label can display an expected digit without claiming validation of an eighth digit. For Batch Divider, whole groups and the remainder together must sum to twelve. The Canvas-free enamel-and-stripe art never supplies privileged data. These are original visual controls, not a warehouse connector or a certified scanner.

## Project handbook

| Need | Start here |
| --- | --- |
| Install a standalone control or umbrella | [Installation](INSTALL.md) · [Quickstart](QUICKSTART.md) |
| Listen to accepted state in an app | [API](docs/API.md) · [Host example](examples/README.md) |
| Understand the model and the original art | [Architecture](docs/ARCHITECTURE.md) · [Design](docs/DESIGN_SYSTEM.md) |
| Test keyboard, motion and performance | [Accessibility](ACCESSIBILITY.md) · [Compatibility](COMPATIBILITY.md) · [Performance](docs/PERFORMANCE.md) |
| Verify deployment and releases | [Deployment](docs/DEPLOYMENT.md) · [Verification](docs/VERIFICATION.md) · [Project checklist](docs/PROJECT-CHECKLIST.md) |
| Report an issue or propose a change | [Support](SUPPORT.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) |
| Check maintainership and scope | [Maintenance](MAINTAINERS.md) · [Governance](GOVERNANCE.md) · [Roadmap](ROADMAP.md) · [Privacy](PRIVACY.md) · [Limitations](DISCLAIMER.md) |

Original work by [Brajesh Kumar](AUTHORS.md) under the [MIT License](LICENSE). Preserve the [artwork notice](NOTICE).
