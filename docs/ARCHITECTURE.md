# Basalt Dispatch architecture

The independently registered modules run with no runtime dependency. The sample route data, arithmetic inputs and batch sizes are not linked; a host may synchronize them if it supplies its own data contract.

~~~mermaid
flowchart LR
  Item[Stable item ID] --> Review[Review another rack]
  Review -->|cancel| Prior[Keep committed assignment]
  Review -->|commit| Route[Update exactly one destination]
  Route --> Carrier[Unlock, travel, dock or snap]
  Route --> Undo[Restore previous committed destination once]
  Digits[Native code input] --> Check[Calculate a weighted check digit]
  Count[Batch size] --> Groups[Show whole groups and remainder]
~~~

Route review is not a commit. Data integrity and events precede decorative carrier movement, which is optional under reduced motion.

## What changes and what doesn't

| Boundary | Dispatch routes | Code check | Batch divider |
| --- | --- | --- | --- |
| Input | Existing tag and proposed rack | String of seven data digits with an optional eighth digit | Integer size from 1–7 |
| Durable in-page state | A defensive snapshot of four fixed assignments | Last accepted label result | Accepted size and twelve-item grouping |
| Ephemeral state | Open review, focus, one undo record and staged carrier position | Unaccepted text while editing | Decorative group layout |
| Output to host | Event on commit or undo only | Event from a successful form submission | Event on a user change |
| Rendering | Unlock, travel, dock or reduced-motion snap | Text plus non-scannable label proof | Full groups plus visible partial group |

The three controls share a gallery, not a state store. The tag set never takes its keys from the consuming application. The editor can review Rack B for a tag in Rack A without changing its assignment, and only the committed event may change host state. A programmatic assignment sets supported values silently and clears pending history where documented. An application that persists a value must implement its own submit logic and validations.

At delivery time [the static builder](../tools/build.mjs) copies the explicit browser allowlist and records the Pages SHA. The archive keeps the individual module separate from the umbrella; a nested subpath in the umbrella does not reduce that package's installed bytes.
