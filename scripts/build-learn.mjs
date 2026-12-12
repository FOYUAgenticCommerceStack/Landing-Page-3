// Writes the /learn answer pages, /learn/compare and /about from scripts/learn-content.mjs (no dependencies, Node 22).
// Run: node scripts/build-learn.mjs   (then commit learn.html, learn/*.html and about.html).
// Each page is plain HTML that works without JavaScript: one question H1, a 30-60 word direct answer, question H2s
// that each open with a direct answer, HTML comparison tables, FAQs, and schema.org Article + FAQPage +
// BreadcrumbList with a speakable answer. Files, not folders, so Netlify serves /learn/x without a redirect.
// `--check` fails if a committed page differs from what the content would build (used in CI).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { UPDATED, FACTS, PAGES, COMPARE, ABOUT } from "./learn-content.mjs";

const root = process.cwd();
const SITE = "https://foyu.ai";
const check = process.argv.includes("--check");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const words = (s) => s.trim().split(/\s+/).length;
const problems = [];
const need = (where, text) => {
  const n = words(text);
  if (n < 30 || n > 60) problems.push(`${where}: answer has ${n} words (30-60 needed)`);
};
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const JOIN = { con: ["Join Now", "/join"], mer: ["Open an Agentic Mini-Store", "/merchants/join"], par: ["Launch an Agentic Mini-Program", "/partners/contact"], dev: ["Register technical interest", "/developers/register-interest"] };
const OG = { con: "con", mer: "mer", par: "par", dev: "dev" };
const ORG = {
  "@type": "Organization", "@id": `${SITE}/#org`, name: "FOYU", url: `${SITE}/`,
  logo: `${SITE}/docs/assets/brand/logo-512.png`,
};

const CSS = `:root{--pri:#004466;--acc:#8A67C2;--ink:#0F2A3A;--body:#34505F;--muted:#566A76;--line:#DCE2E4;--paper:#FFFEFC;--tint:#ECF3F6;--grad:linear-gradient(135deg,#004466 0%,#8A67C2 55%,#F2925C 100%)}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.65 "Instrument Sans",system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:var(--pri)}:focus-visible{outline:2px solid var(--acc);outline-offset:2px;border-radius:6px}
.skip{position:absolute;left:-999px;top:8px;background:var(--ink);color:#fff;padding:8px 14px;border-radius:10px;z-index:9}.skip:focus{left:12px}
header{border-bottom:1px solid var(--line);background:var(--paper)}
.bar{max-width:1080px;margin:0 auto;padding:0 20px;display:flex;align-items:center;gap:20px;min-height:64px;flex-wrap:wrap}
.home{display:flex;align-items:center}.home img{display:block;height:26px;width:auto}
nav.top ul{display:flex;gap:18px;list-style:none;margin:0;padding:0;flex-wrap:wrap}nav.top a{color:var(--body);text-decoration:none;font-weight:550;font-size:15px}nav.top a[aria-current]{color:var(--pri)}
main{max-width:780px;margin:0 auto;padding:28px 20px 56px}
.crumbs ol{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0 0 18px;padding:0;font-size:14px;color:var(--muted)}.crumbs li+li::before{content:"/";margin-right:6px}
h1{font-size:clamp(30px,5vw,44px);line-height:1.12;letter-spacing:-.02em;margin:0 0 16px}
h2{font-size:24px;line-height:1.25;margin:40px 0 10px;letter-spacing:-.01em}
.answer{font-size:19px;color:var(--ink);background:var(--tint);border-left:4px solid var(--pri);padding:16px 18px;border-radius:0 12px 12px 0;margin:0 0 10px}
.meta{font-size:14px;color:var(--muted);margin:0 0 8px}
p{color:var(--body);margin:0 0 14px}
.tscroll{overflow-x:auto;margin:6px 0 18px}
table{width:100%;border-collapse:collapse;font-size:15px;min-width:520px}
caption{text-align:left;font-weight:600;color:var(--ink);padding:0 0 8px}
th,td{text-align:left;padding:11px 12px 11px 0;border-bottom:1px solid var(--line);vertical-align:top;color:var(--body)}
thead th{color:var(--ink);font-weight:650;font-size:14px;border-bottom:1.5px solid var(--ink)}tbody th{color:var(--ink);font-weight:600}
td.us{color:var(--ink);font-weight:550}
details{border-bottom:1px solid var(--line);padding:12px 0}summary{cursor:pointer;font-weight:600;color:var(--ink)}details p{margin:10px 0 0}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;list-style:none;padding:0;margin:8px 0 18px}
.facts li{border:1px solid var(--line);border-radius:14px;padding:14px 16px;color:var(--body);font-size:15px}.facts b{display:block;font-size:30px;line-height:1.1;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.cards{list-style:none;padding:0;margin:8px 0;display:grid;gap:12px}
.cards a{display:block;border:1px solid var(--line);border-radius:14px;padding:16px 18px;text-decoration:none;color:var(--ink);font-weight:600}.cards a span{display:block;color:var(--body);font-weight:400;font-size:15px;margin-top:4px}
.cards a:hover{border-color:var(--pri)}
.btn{display:inline-block;background:var(--pri);color:#fff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:999px;margin:6px 10px 6px 0}.btn.ghost{background:none;color:var(--pri);border:1.5px solid var(--pri)}
.more{font-weight:600}
.cta{margin-top:44px;padding:22px;border-radius:16px;background:var(--tint)}.cta h2{margin-top:0}
footer{border-top:1px solid var(--line);font-size:14px;color:var(--muted)}footer .bar{padding-top:18px;padding-bottom:28px;align-items:flex-start;gap:28px}
@media (max-width:700px){header .bar{gap:6px;padding-top:12px}nav.top{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}nav.top ul{flex-wrap:nowrap;gap:16px;padding:4px 0 12px}nav.top a{white-space:nowrap}.answer{font-size:17px;padding:14px 16px}main{padding-top:18px}}
footer b{display:block;color:var(--ink);margin-bottom:6px}footer ul{list-style:none;margin:0;padding:0}footer li{margin:4px 0}footer a{color:var(--body);text-decoration:none}`;

const NAV = [["Shoppers", "/"], ["Merchants", "/merchants"], ["Partners", "/partners"], ["Developers", "/developers"], ["Learn", "/learn"], ["Docs", "/docs"], ["About", "/about"]];

function shell({ path, title, description, aud, current, schema, body }) {
  const url = SITE + path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta property="og:type" content="article"><meta property="og:site_name" content="FOYU"><meta property="og:locale" content="en_SG">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/media/og/${OG[aud]}.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta property="article:modified_time" content="${UPDATED}">
<link rel="alternate" type="text/plain" title="Notes for AI agents" href="/llms.txt">
<link rel="icon" type="image/svg+xml" href="/media/favicon/harbour.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&display=swap">
<style>${CSS}</style>
${ld({ "@context": "https://schema.org", "@graph": schema })}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="bar"><a class="home" href="/" aria-label="FOYU home"><img src="/brand/wordmark_Harbour.png" alt="FOYU" width="92" height="26"></a>
<nav class="top" aria-label="Main"><ul>${NAV.map(([t, h]) => `<li><a href="${h}"${h === current ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul></nav></div></header>
<main id="main">
${body}
</main>
<footer><div class="bar">
<div><b>FOYU</b><ul><li><a href="/">For shoppers</a></li><li><a href="/merchants">For merchants</a></li><li><a href="/partners">For partners</a></li><li><a href="/developers">For developers</a></li></ul></div>
<div><b>Learn</b><ul><li><a href="/learn">All answers</a></li><li><a href="/learn/compare">Compare</a></li><li><a href="/about">About FOYU</a></li></ul></div>
<div><b>Start here</b><ul><li><a href="/docs">Docs</a></li><li><a href="/docs/mcp">MCP servers</a></li><li><a href="/docs/api">API reference</a></li><li><a href="/app/signin">Sign in</a></li></ul></div>
<div><b>Policies</b><ul><li><a href="/privacy">Privacy</a></li><li><a href="/terms">Terms</a></li><li><a href="/business/privacy">Business privacy</a></li><li><a href="/business/terms">Business terms</a></li></ul></div>
</div></footer>
</body>
</html>
`;
}

const crumbs = (items) => ({
  html: `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([t, h], i) => i === items.length - 1 ? `<li aria-current="page">${esc(t)}</li>` : `<li><a href="${h}">${esc(t)}</a></li>`).join("")}</ol></nav>`,
  ld: { "@type": "BreadcrumbList", itemListElement: items.map(([t, h], i) => ({ "@type": "ListItem", position: i + 1, name: t, item: SITE + h })) },
});

function table(t, caption) {
  const head = `<thead><tr><th scope="col"><span hidden>Topic</span></th>${t.cols.map((c, i) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>`;
  const last = t.cols.length;
  const rows = t.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c, i) => `<td${i === last - 1 && /FOYU|Mini/.test(t.cols[last - 1]) ? ' class="us"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("");
  return `<div class="tscroll"><table>${caption ? `<caption>${esc(caption)}</caption>` : ""}${head}<tbody>${rows}</tbody></table></div>`;
}

const faqBlock = (faq) => faq.length ? `<h2 id="faq">Questions people also ask</h2>\n${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}` : "";
const cta = (aud) => `<section class="cta" aria-labelledby="next"><h2 id="next">Where to go next</h2><p>FOYU is in a private pilot. Join and we will invite you as each part opens.</p><a class="btn" href="${JOIN[aud][1]}">${JOIN[aud][0]}</a><a class="btn ghost" href="/learn">More answers</a></section>`;
const article = (path, p, extra = {}) => ({
  "@type": "Article", "@id": `${SITE}${path}#article`, headline: p.h1, description: p.description, url: SITE + path,
  datePublished: UPDATED, dateModified: UPDATED, inLanguage: "en", author: { "@id": `${SITE}/#org` }, publisher: { "@id": `${SITE}/#org` },
  mainEntityOfPage: SITE + path, image: `${SITE}/media/og/${OG[p.aud ?? "con"]}.jpg`,
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".answer"] }, ...extra,
});
const faqLd = (path, list) => ({ "@type": "FAQPage", "@id": `${SITE}${path}#faq`, url: SITE + path, mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const updated = `<p class="meta">By FOYU · Updated <time datetime="${UPDATED}">${new Date(UPDATED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time></p>`;

const out = {};

// Answer pages
for (const p of PAGES) {
  const path = `/learn/${p.slug}`;
  need(path, p.answer);
  for (const s of p.sections) { need(`${path} "${s.q}"`, s.a); if (!s.q.endsWith("?")) problems.push(`${path}: heading "${s.q}" is not a question`); }
  for (const [q, a] of p.faq) need(`${path} FAQ "${q}"`, a);
  const c = crumbs([["FOYU", "/"], ["Learn", "/learn"], [p.h1, path]]);
  const body = [c.html, `<article>`, `<h1>${esc(p.h1)}</h1>`, `<p class="answer">${esc(p.answer)}</p>`, updated,
    ...p.sections.map((s, i) => [
      `<h2 id="q${i + 1}">${esc(s.q)}</h2>`, `<p>${esc(s.a)}</p>`,
      s.table ? table(s.table) : "",
      s.links ? `<ul class="cards">${s.links.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join("")}</ul>` : "",
      s.more ? `<p><a class="more" href="${s.moreHref}">${esc(s.more)} →</a></p>` : "",
    ].filter(Boolean).join("\n")),
    faqBlock(p.faq), `</article>`, cta(p.aud)].join("\n");
  const qa = [...p.sections.map((s) => [s.q, s.a]), ...p.faq];
  out[`learn/${p.slug}.html`] = shell({ path, title: p.title, description: p.description, aud: p.aud, current: "/learn",
    schema: [ORG, article(path, p), faqLd(path, [[p.h1, p.answer], ...qa]), c.ld], body });
}

// Compare
{
  const p = COMPARE, path = "/learn/compare";
  need(path, p.answer);
  for (const t of p.tables) need(`${path} "${t.q}"`, t.a);
  const c = crumbs([["FOYU", "/"], ["Learn", "/learn"], ["Compare", path]]);
  const body = [c.html, `<article>`, `<h1>${esc(p.h1)}</h1>`, `<p class="answer">${esc(p.answer)}</p>`, updated,
    ...p.tables.map((t, i) => `<h2 id="t${i + 1}">${esc(t.q)}</h2>\n<p>${esc(t.a)}</p>\n${table(t)}`),
    `<h2 id="facts">What can be checked about FOYU?</h2>`,
    `<p>These are design facts of the FOYU stack, true for every order and every agent, and each one can be checked in the public code on GitHub or in FOYU's MCP server cards. They describe how FOYU is built, not usage figures.</p>`,
    `<ul class="facts">${FACTS.map(([n, t]) => `<li><b>${esc(n)}</b>${esc(t)}</li>`).join("")}</ul>`,
    `</article>`, cta("con")].join("\n");
  need(`${path} facts intro`, "These are design facts of the FOYU stack, true for every order and every agent, and each one can be checked in the public code on GitHub or in FOYU's MCP server cards. They describe how FOYU is built, not usage figures.");
  out["learn/compare.html"] = shell({ path, title: p.title, description: p.description, aud: "con", current: "/learn",
    schema: [ORG, article(path, { ...p, aud: "con" }), faqLd(path, [[p.h1, p.answer], ...p.tables.map((t) => [t.q, t.a])]), c.ld], body });
}

// Hub
{
  const path = "/learn";
  const h1 = "Agentic commerce, answered";
  const answer = "Short, direct answers about agentic commerce: what it is, how an AI shopping agent buys safely, how merchants sell to agents, how banks and platforms offer their own agent, and how to connect an assistant with MCP. Each page opens with the answer, then the detail, a comparison table and common questions.";
  need(path, answer);
  const all = [...PAGES.map((p) => [p.h1, `/learn/${p.slug}`, p.description]), [COMPARE.h1, "/learn/compare", COMPARE.description], [ABOUT.h1, "/about", ABOUT.description]];
  const c = crumbs([["FOYU", "/"], ["Learn", path]]);
  const body = [c.html, `<h1>${h1}</h1>`, `<p class="answer">${esc(answer)}</p>`, updated,
    `<h2 id="questions">Which question do you have?</h2>`,
    `<ul class="cards">${all.map(([t, h, d]) => `<li><a href="${h}">${esc(t)}<span>${esc(d)}</span></a></li>`).join("")}</ul>`,
    `<h2 id="facts">What is true for every FOYU order?</h2>`,
    `<ul class="facts">${FACTS.map(([n, t]) => `<li><b>${esc(n)}</b>${esc(t)}</li>`).join("")}</ul>`,
    cta("con")].join("\n");
  out["learn.html"] = shell({ path, title: "Agentic Commerce, Answered | FOYU Learn", description: "Direct answers about agentic commerce and AI shopping agents: what it is, how agents buy safely, how merchants sell to agents, and how to connect an assistant with MCP.", aud: "con", current: "/learn",
    schema: [ORG, { "@type": "CollectionPage", "@id": `${SITE}/learn#page`, name: h1, url: SITE + path, description: answer, dateModified: UPDATED, publisher: { "@id": `${SITE}/#org` }, hasPart: all.map(([t, h]) => ({ "@type": "Article", headline: t, url: SITE + h })) }, c.ld], body });
}

// About
{
  const p = ABOUT, path = "/about";
  need(path, p.answer);
  const c = crumbs([["FOYU", "/"], ["About", path]]);
  const body = [c.html, `<h1>${esc(p.h1)}</h1>`, `<p class="answer">${esc(p.answer)}</p>`, updated,
    `<h2 id="who">Who is FOYU for?</h2>`,
    `<p>FOYU serves four sides of the same purchase. Shoppers get an agent on their side. Merchants get a store agents can read. Banks, telcos and platforms get an agent under their own brand. Developers get the tools to build agents for all of them, under one set of rules.</p>`,
    `<ul class="cards">${[["For shoppers", "/", "The shopping agent on your side"], ["For merchants", "/merchants", "The Agentic Mini-Store"], ["For partners", "/partners", "The Agentic Mini-Program"], ["For developers", "/developers", "The Agentic Dev Platform"]].map(([t, h, d]) => `<li><a href="${h}">${t}<span>${d}</span></a></li>`).join("")}</ul>`,
    `<h2 id="rules">What rules does FOYU never break?</h2>`,
    `<p>Six rules hold for every order, agent and partner on FOYU. They are written into the code, not left to an AI model's judgement, and the public data contracts and agent spec on GitHub show how each one is enforced and checked.</p>`,
    table({ cols: ["What it means"], rows: p.principles }),
    `<h2 id="parts">What are the parts of FOYU?</h2>`,
    `<p>FOYU is one platform with four parts. Every purchase, order or data share, from any of them, passes through the same rules layer before it happens, so the same limits and records apply whether an order starts in the FOYU app or in an outside assistant.</p>`,
    table({ cols: ["What it does"], rows: p.parts }),
    `<h2 id="open">What does FOYU publish openly?</h2>`,
    `<p>FOYU publishes its API description, TypeScript and Python clients, data contracts, the FOYU Agent Spec with a verifier, and examples under the Apache 2.0 licence. Anyone can read how mandates, offers and agent records work, and check FOYU's claims against the code.</p>`,
    `<p><a class="btn ghost" href="https://github.com/FOYUAgenticCommerceStack">FOYU on GitHub</a></p>`,
    `<h2 id="status">Is FOYU available today?</h2>`,
    `<p>FOYU is in a private pilot in Singapore. Accounts are by invitation, the sandbox uses fictional stores, and orders are test orders unless a page says otherwise. Join from any FOYU page and you will be invited as each part opens to more people.</p>`,
    cta("con")].join("\n");
  for (const t of ["FOYU serves four sides of the same purchase. Shoppers get an agent on their side. Merchants get a store agents can read. Banks, telcos and platforms get an agent under their own brand. Developers get the tools to build agents for all of them, under one set of rules."]) need(`${path} who`, t);
  const orgFull = { ...ORG, description: p.answer, slogan: "The Shopping Agent on Your Side",
    knowsAbout: ["Agentic commerce", "AI shopping agents", "Model Context Protocol", "Agent safety", "Payment mandates"],
    sameAs: ["https://github.com/FOYUAgenticCommerceStack"] };
  out["about.html"] = shell({ path, title: p.title, description: p.description, aud: "con", current: "/about",
    schema: [orgFull, { "@type": "AboutPage", "@id": `${SITE}/about#page`, name: p.title, url: SITE + path, description: p.description, dateModified: UPDATED, about: { "@id": `${SITE}/#org` }, mainEntity: { "@id": `${SITE}/#org` }, speakable: { "@type": "SpeakableSpecification", cssSelector: [".answer"] } },
      faqLd(path, [[p.h1, p.answer]]), c.ld], body });
}

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
mkdirSync(join(root, "learn"), { recursive: true });
let stale = 0;
for (const [file, html] of Object.entries(out)) {
  const f = join(root, file);
  if (check) { if (!existsSync(f) || readFileSync(f, "utf8") !== html) { console.error(`${file} is out of date: run node scripts/build-learn.mjs`); stale++; } continue; }
  writeFileSync(f, html);
  console.log(`${file}: ${(html.length / 1024).toFixed(0)} KB`);
}
if (stale) process.exit(1);
