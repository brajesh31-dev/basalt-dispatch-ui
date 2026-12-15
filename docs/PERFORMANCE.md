# Performance and staged rendering

The three control modules have no runtime dependencies. The dispatch carrier uses a bounded visual sequence around a committed assignment. It cancels the active request on disconnect and stops after settling; the numeric controls compute text and SVG from accepted values instead of maintaining a background processing loop.

## Reproduce a useful report

1. Open Dispatch routes directly, select the same stable tag and commit between the same two racks. Keep viewport, device, and motion preference fixed.
2. Observe the unlock, travel and dock sequence separately from the accepted state. A host should see its committed event even if the visual movement is shorter or skipped.
3. Repeat at a narrow viewport with reduced motion, then compare the same operation inside the gallery. Don't attribute the first load of a font or asset to a recurring frame cost.
4. If a failure follows a quick second edit or unmount, include the exact event sequence. Inspect whether a queued frame remained after the rendered element was removed.

A passing software Chromium run establishes the tested sequence, not a physical device's frame rate. Record browser, origin, viewport, input method, and whether an isolated module or umbrella ran. Compare actual loaded asset sizes and state responsiveness rather than adding an arbitrary bundle threshold. See [testing](VERIFICATION.md) and [support](../SUPPORT.md).
