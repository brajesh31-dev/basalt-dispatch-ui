![Basalt Dispatch enamel ledger with luminous carrier stripes](docs/hero.svg)

# Basalt Dispatch UI

Three independent browser controls from an imagined dispatch desk. Edit one tag’s destination without duplicating the tag, check the arithmetic digit of a label, and visualize how twelve items divide into batches. The black enamel art, barcode stripes and docking choreography are original SVG and code, with no runtime assets.

| Tool | Standalone entry | Package identity |
| --- | --- | --- |
| Dispatch routes | [Demo source](dispatch-routes/index.html) | `@brajesh31-dev/basalt-dispatch-ui-dispatch-routes` |
| Code check | [Demo source](code-check/index.html) | `@brajesh31-dev/basalt-dispatch-ui-code-check` |
| Batch divider | [Demo source](batch-divider/index.html) | `@brajesh31-dev/basalt-dispatch-ui-batch-divider` |

Serve the root with `python3 -m http.server 8080` and open `http://localhost:8080/`. Select Reassign to review another rack; the item stays put until Commit. Cancel or Escape discards a review. Undo reverses the last committed move. After a commit the carrier unlocks, travels, and docks with a brief highlight. Reduced motion preserves the same exact assignment without the travel or flare.

```html
<script type="module" src="./dispatch-routes/dispatch-routes.js"></script>
<basalt-routes></basalt-routes>
```

Pack one component with `npm pack ./dispatch-routes` and install the archive in a local consumer. Package names do not imply registry publication. [API](docs/API.md) · [Verification](docs/VERIFICATION.md) · [Accessibility](ACCESSIBILITY.md) · [Integration index](llms.txt).

Original work by Brajesh Kumar under the [MIT License](LICENSE).
