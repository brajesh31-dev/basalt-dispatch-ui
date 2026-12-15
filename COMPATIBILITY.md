# Compatibility

Basalt Dispatch uses browser-native custom elements, Shadow DOM, HTML inputs and inline SVG. It has no runtime library requirements, but its custom element classes are meant for browser-side imports. Serve them as JavaScript modules over HTTP; file URLs and unsupported legacy browsers aren't part of the verified path.

| Surface | What the current checks cover |
| --- | --- |
| Desktop Chromium | Native keyboard and mouse, cancel/focus restoration, same-rack no-op, move and one Undo, sampled SVG stages, and isolated code/divider behavior |
| 390 px touch and reduced motion | Direct routes, touch activation and the same value without staged movement, plus viewport bounds |
| Standalone npm-format install | Each of three archives registers only the intended tag; umbrella registers all three |
| Node for development | Node >=22 required by package metadata. Hosted workflow uses Node 24. |
| Additional browsers, physical devices and assistive technology | Test independently. Chromium coverage does not establish universal cross-engine or screen-reader support. |

The public form semantics are local to each widget. Don't treat a browser event as backend authorization. The code input is a digit string; leading zeroes are not interchangeable with numeric conversion. A "valid" check digit is only an arithmetic match.

For reproducible accessibility issues see [ACCESSIBILITY.md](ACCESSIBILITY.md) and [support](SUPPORT.md).
