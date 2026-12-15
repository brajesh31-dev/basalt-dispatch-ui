# Source, release and host boundaries

The widgets contain sample data in browser memory. They are not a queue processing API, authentication system, source verifier or warehouse control. The embedding app owns actual permissions, associations, records and network access.

| Where | What is checked |
| --- | --- |
| Browser model | Route changes apply to known tag and rack values; only a committed change is reported. Digit and grouping validation are local checks, not authorization. |
| Browser host | Public events expose current sample state to the page. Validate any corresponding real records and permissions independently. |
| Build and Pages | Check the intended commit and the allowlisted artifact. Review source, secret and malware scan results on the exact revision. |
| Release and registry | Pin the tag, confirm the checksum or package integrity, and compare installed browser entries. Treat credential handling as a separate requirement. |

For a suspected problem use the [private advisory path](../SECURITY.md), with a fictional example and the affected version. Check the type of failure before publishing conclusions about a service: a checksum mismatch is different from registry authentication, a hosted file change, or a runtime program flaw. Do not put secrets or actual freight details in test cases. Protect write permissions and don't overwrite a published artifact to conceal the issue.
