# Host integration example

The [committed route example](vanilla-js/index.html) imports only Dispatch routes. It reads the starting accepted assignment for DX-091 and mirrors that rack into a hidden named field. The separate result updates only when the host receives the change event. No form sends a record, and all tags are sample values.

Run the local checkout over HTTP, then open `/examples/vanilla-js/`, or use the [deployed example](https://brajesh31-dev.github.io/basalt-dispatch-ui/examples/vanilla-js/). Review Rack B and Cancel or Escape: the outer readout should stay at Rack A. Repeat and commit: it becomes Rack B. Undo: it returns to Rack A once. Test with reduced motion as well; the accepted data must remain exactly the same.

If your app assigns `value` itself, re-read the property and update the host mirror; a programmatic write doesn't emit the user event. See [the API](../docs/API.md) for the other instruments and [installation](../INSTALL.md) for connecting the same independent module through a package.
