# Quickstart

Open [Dispatch routes](https://brajesh31-dev.github.io/basalt-dispatch-ui/dispatch-routes/) and reassign fictional tag DX-091. Review a move to Rack B, then cancel: Rack A remains committed. Review it again and commit. Only DX-091 changes. Select **Undo last move** to restore Rack A once. Watch the label and focus, then repeat with reduced motion.

## Add it to a host page

With the route module in its original relative folder, serve this page over HTTP:

~~~html
<script type="module" src="./dispatch-routes/dispatch-routes.js"></script>
<basalt-routes></basalt-routes>
<p id="host">No committed change yet.</p>
<script type="module">
  document.querySelector("basalt-routes").addEventListener("basalt-route-change", ({ detail }) => {
    document.querySelector("#host").textContent =
      detail.operation + ": " + detail.id + " → " + detail.routes[detail.id].toUpperCase();
  });
</script>
~~~

A cancelled review emits nothing, so the host readout remains unchanged. The route event can be consumed before the carrier finishes its decorative path. Assigning properties programmatically is silent; update any host mirrors yourself after a reset.

Next try a seven-digit code preserving a leading zero, `0123456`. The expected check digit is 5. Compare `01234565` and `01234564` to see the distinction between a match and a mismatch. For Batch Divider, set size 5 and verify two full groups and two left over.

See [installation](INSTALL.md), [direct integration example](examples/README.md), and [component contracts](docs/API.md).
