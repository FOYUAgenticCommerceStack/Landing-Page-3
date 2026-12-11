# Governance

How decisions are made for foyu.ai website.

## Roles

| Role | Who | What they do |
|---|---|---|
| Owner and maintainer | Edoardo Ferrazzani ([@EdoardoFerrazzani](https://github.com/EdoardoFerrazzani)), founder of FOYU | Sets direction, approves plans, owns releases, partners, licences and anything that touches live money |
| Lead engineer | Claude, working under the owner's instructions | Plans, builds, tests and documents; may merge its own test-mode pull requests once every check is green |
| Code owners | Listed in [`.github/CODEOWNERS`](.github/CODEOWNERS) | Review and approve pull requests for the paths they own |
| Contributors | FOYU team and invited collaborators | Propose changes through issues and pull requests ([CONTRIBUTING.md](CONTRIBUTING.md)) |

## How decisions are recorded

- **Cross-stack decisions:** architecture decision records in FOYU-POC `docs/adr` (ADR 0001 scope and stack, ADR 0002 proprietary products in their own repositories, and later ones).
- **Status of every component:** FOYU-POC `docs/stack-status.md`, levels L0 (placeholder) to L5 (live).
- **Contracts between products:** `@foyu/schemas` in FOYU-POC. A contract changes there first, by pull request, and the copies follow.

## Decisions only the owner can take

- Anything that moves real money: live keys, a live-mode switch, a new payment partner. These also need a signed partner contract and counsel's sign-off.
- Changing a repository's visibility or licence.
- Publishing a release or a package.
- Making a public claim about FOYU (the `foyu-claim-guard` skill checks copy first).

## Releases

Versions follow [Semantic Versioning](https://semver.org). Every merge to `main` deploys to foyu.ai through Netlify; pull requests get a preview link. The owner publishes the GitHub release and its notes.

## Changing this document

By pull request, approved by the owner.
