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
