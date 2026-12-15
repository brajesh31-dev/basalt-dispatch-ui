# Accessibility

Every route has a named native button. The move is reviewed with a labeled native select and Commit and Cancel buttons; users can press Escape while reviewing. Cancel, commit, and undo return focus to the item's row. A polite status reports the result. The carrier and barcode art are decorative only. Code input is labeled with a numeric keyboard hint. Batch divider uses a native range. Reduced motion snaps the carrier directly to its committed rack and suppresses decorative highlights.

## Reproduce without relying on SVG

| Tool | Keyboard or touch case | Expected result |
| --- | --- | --- |
| Dispatch routes | Focus Reassign for DX-091, pick a rack, then press Escape. Start again, Commit and use Undo once. | Cancel returns focus and preserves the mapping. Commit updates one tag with an explicit status. Undo restores the earlier rack and then disables itself until another committed move. |
| Code check | Type a seven-digit label with a leading zero. Submit with Enter and compare correct and wrong eighth digits. | The text result communicates the expected digit or whether it matched. The bars are not the result. |
| Batch divider | Tab to the slider; press End or choose size 5. | The accepted size stays numeric and all twelve items remain represented, including a partial final group. |

Repeat the exact cases with reduced motion. At narrow widths check that review buttons and status remain visible and that you do not need hover or color alone. Automated Chromium evidence does not establish every assistive technology, physical phone or contrast condition. If reporting an issue, include the environment and first unexpected focus or state change, not personal or health information.
