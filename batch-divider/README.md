# Batch Divider

[Live independent demo](https://brajesh31-dev.github.io/basalt-dispatch-ui/batch-divider/) · [Full gallery](https://brajesh31-dev.github.io/basalt-dispatch-ui/) · [v1.0.0](https://github.com/brajesh31-dev/basalt-dispatch-ui/releases/tag/v1.0.0)

## Try it

Choose a group size of 5 with the native slider. Twelve sample items produce two complete groups and a partial group of two. Use End to choose 7: one complete group of seven and five left over. The graphic always represents exactly twelve items.

## Load one component

Configure the scoped GitHub Packages registry as described in [installation](../INSTALL.md), then install:

~~~sh
npm install @brajesh31-dev/basalt-dispatch-ui-batch-divider@1.0.0
~~~

Or serve the sibling browser module and use this direct markup:

~~~html
<script type="module" src="./batch-divider.js"></script>
<basalt-divider></basalt-divider>
~~~

The independent entry registers only this tag on a clean document. Use HTTP for module loading; a pinned release tarball is available without registry setup.

## Read the accepted state

Read the accepted group size from `element.value`. Finite programmatic numbers are rounded and clamped from 1 to 7 without emitting. An effective user change emits `{size, full, remainder}`. The integer invariant is `size * full + remainder === 12`.

The public event is `basalt-batch-change`, bubbling and composed across the shadow boundary. The example is a fixed sample, not a warehouse capacity or packaging compliance calculation.

See [API](../docs/API.md), [the worked quickstart](../QUICKSTART.md) and [accessibility](../ACCESSIBILITY.md).
