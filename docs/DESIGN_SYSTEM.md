# Dispatch desk design and motion

The original dispatch desk uses dark enamel, two visible rack beds, engraved rails, and luminous stripes. The imagery visualizes assignment and progress; the stable tag, selected rack, and named result remain readable in text.

| Instrument | Visual metaphor | State the host should use |
| --- | --- | --- |
| Dispatch routes | An unlock, carrier travel, and short dock flare | Committed mapping plus `operation` and `id`; review and cancel aren't changes |
| Code check | Dense illuminated stripes echo a label proof | The digit string, expected digit and arithmetic result; stripes do not encode a scannable label |
| Batch divider | A ledger grid with full groups and a final smaller row | The accepted size, whole batches and explicit remainder |

The carrier can animate after an accepted event has been dispatched. If the user prefers reduced motion, the same item and rack settle without travel. When comparing runs, preserve the original dark enamel, marked rack beds, label wording and focus outlines. Do not use a flash as the only way of conveying success. Keyboard focus should move into the active editor and return to the relevant tag after cancel or commit when feasible.

Each custom element owns its shadow tree and its SVG. The internal palette and path geometry are not public theming tokens. Integrators should use the component at its published tag, not query private classes to learn an assignment. See [the real desk](https://brajesh31-dev.github.io/basalt-dispatch-ui/) and [original rights notice](../NOTICE).
