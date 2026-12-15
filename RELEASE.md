# Release and distribution

Stable downloads are attached to [v1.0.0](https://github.com/brajesh31-dev/basalt-dispatch-ui/releases/tag/v1.0.0). The gallery tracks verified main and can serve newer documentation without changing any bytes in that release. Public npm is distinct and is not used by these publishing workflows.

## Before an authorized release

1. Confirm the full intended main SHA, the applicable license and notices, review all issue and PR state, and preserve any unique work before keeping only main.
2. Require exact Pages, CodeQL, secret and malware results. Read native alerts as well; a green CodeQL run is not evidence of zero alerts. Verify the live `version.json` SHA and direct entry routes.
3. Verify the scoped independent package installs (one tag each) and the umbrella archive (three tags). Check the version in the umbrella and component manifests and that the new candidate tag does not already exist.
4. Review the source and separate artifact upload without assuming a newly found issue has been resolved by a previous tag. New release dispatch requires separate authorization; do not publish in response to a documentation-only merge.

## Verify channels separately

- **GitHub Release:** run the release workflow with the exact source SHA for a new approved version. Verify the tag SHA and download the source ZIP, four tarballs and `SHA256SUMS`; compare named files against the manifest.
- **GitHub Packages:** use the scoped-package workflow for the approved published tag. Install from the real authenticated registry and compare integrity and intended entry bytes. Scope credentials in the registry client, not the browser.
- **GitHub-backed CDN:** use the tagged delivery workflow to compare the actual served modules with the official source tag. Those bytes do not prove an npm registry install.
- **Pages:** verify the main-deployment SHA separately. See [deployment](docs/DEPLOYMENT.md) and [verification](docs/VERIFICATION.md).

If a package already exists with different bytes, stop and investigate. Do not publish over it, move a tag, or claim an authorization you did not receive. Repair a regression via a new tested commit and verify deployment of the correction.
