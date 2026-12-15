# Basalt Dispatch project checklist

Apply both the original 525-item checklist and the expanded follow-up to this browser-only library. **Keep** a useful existing implementation, **Improve** it where it was thin or stale, **Add** a missing applicable guide or test, and mark unsupported infrastructure **Not applicable**. Equivalent paths satisfy one requirement without creating duplicate files.

| Area | What is kept, improved or added |
| --- | --- |
| Identity and scope | Keep original artwork, MIT and NOTICE. Use [authors](../AUTHORS.md), [maintainers](../MAINTAINERS.md), [contributor credit](../CONTRIBUTORS.md), [governance](../GOVERNANCE.md) and [citation](../CITATION.cff) instead of inventing attribution. |
| Community and review | Expand [contributing](../CONTRIBUTING.md) and [support](../SUPPORT.md), add [conduct](../CODE_OF_CONDUCT.md), [PR evidence](../.github/PULL_REQUEST_TEMPLATE.md), targeted [issue forms](../.github/ISSUE_TEMPLATE/) and review ownership. |
| Guides and diagrams | Deepen the [front door](../README.md), [onboarding](../QUICKSTART.md), [installs](../INSTALL.md), [API](API.md), [architecture](ARCHITECTURE.md), and [design and motion](DESIGN_SYSTEM.md). Cover [limits](../DISCLAIMER.md), [accessibility](../ACCESSIBILITY.md), [compatibility](../COMPATIBILITY.md), [performance](PERFORMANCE.md), and [roadmap](../ROADMAP.md). |
| Modules and examples | Keep the original three standalone registrations and umbrella, add [element metadata](../custom-elements.json), an actual [host example](../examples/README.md), and more useful independent component readmes. Avoid asking the widget to validate a real dispatch or a barcode standard. |
| Security and verification | Keep configured native checks and dependency automation, and add [runtime trust boundaries](SECURITY-BOUNDARIES.md) and [privacy](../PRIVACY.md) detail. Run [contract and package checks](../tests/package.test.mjs), [built browser tests](../tests/chromium.mjs), the [link audit](../scripts/check-docs.mjs) and exact hosted workflows. |
| Release and deployment | Expand [release guidance](../RELEASE.md), [deployment](DEPLOYMENT.md), [changelog](../CHANGELOG.md) and [verification](VERIFICATION.md). Preserve v1.0.0 and existing scoped channels. The version marker and authenticated registry answer different questions. |
| Discoverability | Keep the [original hero](hero.svg), add an original browser mark and accurate gallery metadata, use real standalones in the [sitemap](../sitemap.xml), and maintain [llms.txt](../llms.txt) and its alias. |
| Conditional or not applicable | No account or production data pipeline, authentication API, database schema, package manager alternatives, cloud worker, container/Kubernetes, visual monitoring backend, ML, media-upload service, or device connection. No falsely claimed shadcn registry or public npm publishing. |

## Acceptance

- Verify issue/PR queues and branches, exact Pages/CodeQL/secret/malware runs and current native security findings.
- Verify the live candidate SHA and compare public files, including all three controls and the example.
- Test Cancel, Escape, Commit and one Undo, an illustrative leading-zero check digit and exact twelve-item allocation. Run keyboard and reduced-motion checks even for a docs-focused update.
- Verify the immutable version and packages separately. Record anything that is not applicable or that remains blocked; don't substitute a pass from an older commit.
