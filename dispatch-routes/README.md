# Dispatch Routes

[Live independent demo](https://brajesh31-dev.github.io/basalt-dispatch-ui/dispatch-routes/) · [Full gallery](https://brajesh31-dev.github.io/basalt-dispatch-ui/) · [v1.0.0](https://github.com/brajesh31-dev/basalt-dispatch-ui/releases/tag/v1.0.0)

## Try it

Review a destination without changing the four committed assignments. Focus Reassign DX-091, select Rack B, and press Escape: Rack A remains. Commit the same move; only DX-091 changes. Undo returns it to Rack A and is disabled after that one reversal.

## Load one component

Configure the scoped GitHub Packages registry as described in [installation](../INSTALL.md), then install:

~~~sh
npm install @brajesh31-dev/basalt-dispatch-ui-dispatch-routes@1.0.0
~~~

Or serve the sibling browser module and use this direct markup:

~~~html
<script type="module" src="./dispatch-routes.js"></script>
<basalt-routes></basalt-routes>
~~~

The independent entry registers only this tag on a clean document. Use HTTP for module loading; a pinned release tarball is available without registry setup.

## Read the accepted state

Read or assign the known item-to-rack map in `element.value`. Reads are defensive copies, writes ignore unknown tag/rack values and clear pending review and undo silently. Accepted user operations emit `{operation, id, routes}`; cancel, a same-rack no-op and merely opening the editor do not.

The public event is `basalt-route-change`, bubbling and composed across the shadow boundary. The staged carrier is presentation. The host can use the committed event immediately, and the same accepted state is available with reduced motion.

See [API](../docs/API.md), [the worked quickstart](../QUICKSTART.md) and [accessibility](../ACCESSIBILITY.md).
