<p align="center">
  <img src="docs/assets/brand/banner.png" alt="foyu.ai: the FOYU website and developer docs" width="100%">
</p>

<p align="center">
  <a href="https://github.com/FOYUAgenticCommerceStack/Landing-Page-3/actions/workflows/site-check.yml"><img src="https://github.com/FOYUAgenticCommerceStack/Landing-Page-3/actions/workflows/site-check.yml/badge.svg" alt="site-check"></a>
  <img src="https://img.shields.io/badge/status-preview%20%C2%B7%20test%20mode-004466" alt="Status: preview, test mode">
  <img src="https://img.shields.io/badge/hosted%20on-Netlify-5A358C" alt="Hosted on Netlify">
  <img src="https://img.shields.io/badge/build%20step-none-8A67C2" alt="No build step">
</p>

<p align="center">
  <a href="https://foyu.ai"><b>foyu.ai</b></a> ·
  <a href="https://foyu.ai/docs"><b>Docs</b></a> ·
  <a href="https://foyu.ai/docs/mcp"><b>MCP setup</b></a> ·
  <a href="https://foyu.ai/docs/api"><b>API</b></a> ·
  <a href="SECURITY.md"><b>Security</b></a> ·
  <a href="CONTRIBUTING.md"><b>Contributing</b></a>
</p>

# foyu.ai

**The FOYU website and developer docs: static pages, published from this repository by Netlify, with the app and MCP addresses proxied to the FOYU app server.**

## What is here

| Path | What it serves |
|---|---|
| [`index.html`](index.html) | The site: Consumer, Merchant, Partner and Developer pages |
| [`docs/`](docs) | Developer docs at [foyu.ai/docs](https://foyu.ai/docs), [/docs/mcp](https://foyu.ai/docs/mcp) and [/docs/api](https://foyu.ai/docs/api) |
| [`business/`](business), `privacy.html`, `terms.html`, `cookies.html` | Policies for shoppers and for businesses |
| [`demo/`](demo) | Public demo pages, such as the test-mode demo store |
| [`gallery.html`](gallery.html) | Review gallery of the mockups |
| [`brand/`](brand), [`media/`](media) | Logos, favicons, icons, Pip, films, posters and product photos |
| [`llms.txt`](llms.txt), [`.well-known/`](.well-known) | Notes for AI agents and well-known files |
| [`netlify.toml`](netlify.toml) | Redirects, proxies and security headers |

## How the addresses fit together

```mermaid
flowchart LR
  U["Visitor or agent"] --> N["foyu.ai<br/>(Netlify, this repo)"]
  N -- "static pages" --> S["/, /docs, /docs/mcp, /docs/api"]
  N -- "proxy" --> A["FOYU app server<br/>/app · /merchants/app · /partners/app · /developers/app"]
  N -- "proxy" --> M["MCP servers<br/>/mcp · /merchants/mcp · /partners/mcp · /developers/mcp"]
```

`netlify.toml` proxies only to FOYU hosts. FOYU is a preview in test mode: no real money moves.

## Run it locally

There is no build step. Serve the folder and open it in a browser:

```bash
npx serve .            # or: python3 -m http.server 8080
node scripts/check-site.mjs
```

## Deploy

Netlify publishes the repository root:

- Branch: `main`
- Build command: leave empty
- Publish directory: `.`

Every push to `main` redeploys foyu.ai. Pull requests get their own preview link.

## Checks

`node scripts/check-site.mjs` runs on every pull request (workflow `site-check`). It checks that every page parses, every local link has a file or a redirect, `netlify.toml` proxies only to FOYU hosts and keeps its security headers, nothing looks like a secret key, and no page claims live money. Every Monday the same workflow asks foyu.ai for each page and opens a `site-check` issue if one does not answer.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), [GOVERNANCE.md](GOVERNANCE.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Help: [SUPPORT.md](SUPPORT.md).

## Security

Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Never in an issue.

---

<p align="center"><sub>Part of the <a href="https://github.com/FOYUAgenticCommerceStack">FOYU Agentic Commerce Stack</a></sub></p>
