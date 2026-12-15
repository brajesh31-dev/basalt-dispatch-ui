# Security policy

Basalt Dispatch's public package runs locally in the browser. It doesn't authenticate users, read real shipping records, submit codes, or command equipment. It ships three original control modules, an umbrella, and a static demo. A user's checked digit is an arithmetic result, not a security decision.

Report suspected vulnerabilities through [GitHub private advisories](https://github.com/brajesh31-dev/basalt-dispatch-ui/security/advisories/new). Include the relevant commit or version and channel, exact affected instrument and a small fabricated reproduction. Don't put credentials, personal identifiers or real operational labels in an issue or recording. Report ordinary UI and install bugs through [support](SUPPORT.md).

If an official archive fails its advertised checksum, stop before consuming it. Document the exact release, filename, and expected and observed public hashes. Don't install a replacement from an unverified source. The maintainer checks native security findings, exact workflow evidence, and separately authenticated package integrity. Verify fixes on the affected install or browser path and publish a new version only when authorized. See [security boundaries](docs/SECURITY-BOUNDARIES.md), [privacy](PRIVACY.md), and [release gates](RELEASE.md).
