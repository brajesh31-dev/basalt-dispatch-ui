# Code Check

[Live independent demo](https://brajesh31-dev.github.io/basalt-dispatch-ui/code-check/) · [Full gallery](https://brajesh31-dev.github.io/basalt-dispatch-ui/) · [v1.0.0](https://github.com/brajesh31-dev/basalt-dispatch-ui/releases/tag/v1.0.0)

## Try it

Enter `0123456` and submit. The weighted total is 45, so the expected digit is 5. Submit `01234565` for a match and `01234564` for a mismatch. The input is a string, so the leading zero is part of the payload.

## Load one component

Configure the scoped GitHub Packages registry as described in [installation](../INSTALL.md), then install:

~~~sh
npm install @brajesh31-dev/basalt-dispatch-ui-code-check@1.0.0
~~~

Or serve the sibling browser module and use this direct markup:

~~~html
<script type="module" src="./code-check.js"></script>
<basalt-code></basalt-code>
~~~

The independent entry registers only this tag on a clean document. Use HTTP for module loading; a pinned release tarball is available without registry setup.

## Read the accepted state

Read or assign a seven- or eight-digit string in `element.value`. An invalid programmatic string doesn't replace the previous accepted label. User submissions of an accepted digit string emit `{code, expected, valid}`; `valid` is `null` when only the seven-digit payload is provided. A string with a mismatched eighth digit is accepted as an editor input and reported as a mismatch.

The public event is `basalt-code-check`, bubbling and composed across the shadow boundary. Illustrated bars are not a scannable encoding, and a matching digit does not authenticate a source or establish a standards-certified label.

See [API](../docs/API.md), [the worked quickstart](../QUICKSTART.md) and [accessibility](../ACCESSIBILITY.md).
