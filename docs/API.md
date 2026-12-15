# API

**Dispatch routes** (`basalt-routes`) reads a defensive object of four stable IDs, each with an `a` or `b` destination. Programmatic object updates may set any existing known ID to either rack; they ignore unknown IDs/destinations and clear pending/undo state without emitting. User Commit moves exactly one ID and preserves all other routes. Undo reverses only the last successful commit and cannot be repeated. Cancel, Escape, and same-rack no-ops emit nothing. One composed, bubbling `basalt-route-change` event carries `{operation, id, routes}` after a committed move or undo.

**Code check** (`basalt-code`) accepts seven data digits and an optional eighth check digit. It multiplies positions 1, 3, 5, 7 by 3 and positions 2, 4, 6 by 1, sums the products, and uses the nonnegative amount needed to reach the next multiple of ten. When eight digits are present it reports whether the final digit matches. Successful form submissions emit `basalt-code-check` with `{code, expected, valid}`, where valid is null when only the seven-digit payload is available. The bars are illustrative, not a scannable barcode or validation of provenance.

**Batch divider** (`basalt-divider`) has an integer `value` between 1 and 7. It divides a fixed twelve-item sample, shows the last partial group when necessary, and emits `basalt-batch-change` with `{size, full, remainder}` on a user change.
