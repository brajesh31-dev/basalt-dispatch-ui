# Roadmap

The shipped scope is three browser controls: assignment review, illustrative weighted check digits, and splitting a fixed sample of twelve. The roadmap describes evidence for possible improvements, not a release promise.

| Area | Candidate | Evidence required |
| --- | --- | --- |
| Consumer integration | More examples of mirroring a committed assignment | A live browser example that never mistakes review or cancel for commit |
| Compatibility | Broader coverage of mobile input and browsers | Recorded runtime/device results for the same state and focus checks |
| Accessibility | Additional manual review of state and status behavior | Reproducible keyboard and assistive-technology cases rather than a generic compliance badge |
| Distribution | Easier auditing of package paths and exact release assets | Checked checksums, clean isolated install and a verified tagged file URL |
| Performance | A repeatable low-powered-device render profile | Distinguish delays during the first load from repeated work at rest |

No automatic dispatch, authentication, barcode certification, or equipment connection is planned by this checklist. See [design limits](DISCLAIMER.md) and [contribution guide](CONTRIBUTING.md).
