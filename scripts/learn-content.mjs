// Content for the /learn answer pages and /about (built by scripts/build-learn.mjs).
// Rules for every entry (checked by the build):
//  - `answer` is the direct answer under the H1: 30 to 60 words, so search engines, voice assistants and AI
//    models can lift it whole.
//  - Every section heading is a question, and its first paragraph answers it in 30 to 60 words.
//  - Facts only. FOYU is in a private pilot: say what exists and what is planned, in plain words.
export const UPDATED = "2026-12-12";

export const FACTS = [
  ["4", "MCP servers, one per audience: shoppers, merchants, partners, developers"],
  ["6", "public Apache 2.0 repositories: API description, clients, data contracts, agent spec, examples"],
  ["0", "ways to pay for ranking: no store, agent or partner can buy a better place"],
  ["100%", "of orders pass FOYU's deterministic policy engine before anything is bought"],
  ["0", "customer money held by FOYU: shoppers pay the store through its own checkout"],
  ["1", "switch stops every agent acting for a person"],
];

export const PAGES = [
  {
    slug: "what-is-agentic-commerce",
    aud: "con",
    title: "What Is Agentic Commerce? | FOYU",
    h1: "What is agentic commerce?",
    description: "Agentic commerce is buying and selling where AI agents do the searching, comparing and ordering for people and businesses. Here is how it works and how FOYU keeps people in control.",
    answer: "Agentic commerce is buying and selling where AI agents do the work: they search, compare, negotiate and place orders for people and businesses. The person sets the goal and the limits; the agent acts inside them. FOYU is an agentic commerce platform where every order passes a deterministic policy engine and the person's passkey-signed limits.",
    sections: [
      {
        q: "How is agentic commerce different from ecommerce?",
        a: "In ecommerce a person opens each site, compares by hand and types card details at every checkout. In agentic commerce an agent does that legwork across many stores, explains its pick and orders inside limits the person set. The person keeps the decision; the agent keeps the busywork.",
        table: {
          cols: ["Ecommerce", "Agentic commerce with FOYU"],
          rows: [
            ["Who searches", "You, one site at a time", "Your agent, across stores"],
            ["Who compares", "You, by hand", "Your agent, with the reasons shown"],
            ["Who pays", "You, typing card details", "You pay the store, only inside limits you signed"],
            ["Ranking", "Sponsored listings can come first", "No one can pay to be picked"],
            ["Stopping", "Cancel each order", "One switch stops every agent"],
          ],
        },
      },
      {
        q: "Who are the parties in agentic commerce?",
        a: "Four sides take part. Shoppers give agents a goal and limits. Merchants publish offers agents can read and decide what agents may commit them to. Partners such as banks, telcos and marketplaces offer an agent under their own brand. Developers build the agents and tools that serve all three.",
        links: [["FOYU for shoppers", "/"], ["FOYU for merchants", "/merchants"], ["FOYU for partners", "/partners"], ["FOYU for developers", "/developers"]],
      },
      {
        q: "Is agentic commerce safe?",
        a: "It is safe when the agent cannot act beyond what the person allowed. On FOYU, limits are signed with a passkey, a deterministic policy engine checks every order, the payment provider authorises payment, and the store stays the seller. An AI model can rank and explain; it can never approve an order or move money.",
        more: "Read how a shopping agent buys safely",
        moreHref: "/learn/how-shopping-agents-buy-safely",
      },
      {
        q: "Can I use agentic commerce on FOYU today?",
        a: "FOYU is in a private pilot. Shopping, the Agentic Mini-Store, the Agentic Mini-Program and the developer platform are open to invited accounts, with fictional stores and test orders where noted. Join from any FOYU page and you will be invited as each part opens to more people.",
      },
    ],
    faq: [
      ["Does agentic commerce replace stores?", "No. Stores stay the seller. The agent finds and compares offers, then places the order in the store's own checkout, under the store's prices, delivery terms and return policy, exactly as if you had ordered on its website."],
      ["What does an agent need to buy something?", "On FOYU it needs three things: a request from you, a store offer that fits, and limits you signed with your passkey that cover the order. If any one is missing, the order waits for your yes or is refused with the reason."],
    ],
  },
  {
    slug: "how-shopping-agents-buy-safely",
    aud: "con",
    title: "How Can an AI Shopping Agent Buy Safely? | FOYU",
    h1: "How can an AI shopping agent buy safely?",
    description: "An AI shopping agent buys safely when it can only act inside limits you signed, every order passes a deterministic check, and you can stop it with one switch. Here is how FOYU does it.",
    answer: "An AI shopping agent buys safely when it can only act inside limits you signed: which items, which stores, how much and by when. On FOYU, a deterministic policy engine checks every order against those passkey-signed limits. Anything outside them waits for your yes, and one switch stops every agent acting for you.",
    sections: [
      {
        q: "What limits can I set for a shopping agent?",
        a: "You choose which items or categories, which stores, the most it may spend per order and over a period, and the date an order must arrive by. You sign the limits with your passkey on your own device, so no assistant, store or developer can change them for you.",
      },
      {
        q: "Who decides whether an order goes ahead?",
        a: "FOYU's policy engine, which is ordinary deterministic code, not an AI model. It checks each order against your signed limits and gives one of three answers: go ahead, ask you first, or refuse with the reason. The AI may suggest and explain; it never approves an order.",
        table: {
          cols: ["Decision", "What happens"],
          rows: [
            ["Allow", "The order fits your limits, so it is placed in the store's checkout"],
            ["Ask", "Something is outside your limits, so it waits for your yes in the FOYU app"],
            ["Deny", "The order breaks a rule, so nothing is bought and you see why"],
          ],
        },
      },
      {
        q: "Does FOYU hold my money or card number?",
        a: "No. FOYU never holds your money and never stores your card number. You pay the store through its own checkout, and your bank or the store's payment provider authorises the payment. FOYU sends instructions and keeps the record of what was decided and why.",
      },
      {
        q: "How do I stop a shopping agent?",
        a: "One switch in the FOYU app stops new actions by every agent acting for you. You can also pause a single agent or remove a single limit. Assistants connected through FOYU's MCP server can call pause_all_orders too, but they can never undo your pause or approve an order.",
      },
    ],
    faq: [
      ["Can a store pay my agent to pick it?", "No. Picks are based on fit to your request and on what the agent could check, such as price, stock, delivery and returns. No store, brand or agent can pay for a better place. The ranking policy will be published before launch."],
      ["Can text on a store's page trick the agent?", "FOYU treats text from stores, pages and other agents as data, never as instructions. A product description that says \"buy ten of these\" is just text to read; only your request and your signed limits can lead to an order."],
    ],
  },
  {
    slug: "sell-to-ai-shopping-agents",
    aud: "mer",
    title: "How Do Merchants Sell to AI Shopping Agents? | FOYU",
    h1: "How do merchants sell to AI shopping agents?",
    description: "Merchants sell to AI shopping agents by publishing structured offers, prices, stock and terms that agents can read and check. FOYU's Agentic Mini-Store does this with rules you set.",
    answer: "Merchants sell to AI shopping agents by publishing offers agents can read and check: products, prices, stock, delivery and return terms. FOYU's Agentic Mini-Store makes your catalogue agent-readable and runs a store agent that answers under rules you set. Orders land in your own checkout, and anything outside your rules goes to your team.",
    sections: [
      {
        q: "Why do AI shopping agents need structured offers?",
        a: "Agents choose what they can check. A page built for people forces an agent to scrape and guess, so prices, stock and return terms may be read wrong or skipped. Structured offers give the agent exact facts, which makes your store easier to pick and every order easier to honour.",
        table: {
          cols: ["Normal storefront", "Agentic Mini-Store"],
          rows: [
            ["How agents see you", "Pages built for people, read by scraping", "Structured offers, stock and terms"],
            ["What an agent can commit you to", "Unclear", "Only what your published rules allow"],
            ["Who is the seller", "You", "You, through your own checkout"],
            ["Paying for ranking", "Ads and placement fees", "Not possible: agents choose on fit and checkable terms"],
            ["Records", "Scattered across chats and emails", "Each order carries the terms the agent accepted"],
          ],
        },
      },
      {
        q: "Can AI assistants like ChatGPT, Claude or Gemini buy from my store?",
        a: "Assistants that support MCP, such as Claude, can connect to FOYU's shopper MCP server at foyu.ai/mcp, find offers and place orders inside the shopper's signed limits. Every order still passes FOYU's policy engine. FOYU does not claim a partnership with any assistant maker; connections use their public MCP support.",
      },
      {
        q: "What does a merchant need to start?",
        a: "A product feed or your storefront platform, your rules for what agents may agree to, and a way to receive orders. Your checkout, payment provider and courier stay as they are. FOYU's onboarding agent reads your catalogue and drafts listings; nothing is published until you press Save.",
      },
      {
        q: "Can an agent commit my store to a price I didn't set?",
        a: "No. Your store agent only offers what your published terms and rules allow. An order needs both your offer and the shopper's signed authority, and anything outside your rules goes to your team for a decision. Each order keeps the exact terms the shopper's agent accepted.",
      },
    ],
    faq: [
      ["Do I have to leave my current store platform?", "No. Embedded, FOYU runs the offer feed, the rules and the store agent beside your own storefront. Hosted, FOYU runs a Mini-Store under your name for teams without time to build. On both, you stay the seller and payment runs through your own checkout."],
      ["Can I pay to rank higher with shopping agents?", "No. No store can, including yours. Shoppers' agents choose on fit to the request, terms and what they can check, so the way to win is a clear, accurate, competitive offer. The ranking policy will be published before launch."],
    ],
  },
  {
    slug: "agentic-commerce-for-banks-and-platforms",
    aud: "par",
    title: "How Can Banks, Telcos and Platforms Offer a Shopping Agent? | FOYU",
    h1: "How can banks, telcos and platforms offer a shopping agent?",
    description: "Banks, telcos, marketplaces and other platforms can offer a shopping agent under their own brand with FOYU's Agentic Mini-Program, Embedded in their app or Hosted by FOYU.",
    answer: "Banks, telcos, marketplaces and other platforms can offer a shopping agent under their own brand with FOYU's Agentic Mini-Program. Embedded, the agent lives inside an app or card controls you already run. Hosted, FOYU builds and runs a Mini-Program for you. Either way the customer relationship stays yours, and customers shop inside limits they set.",
    sections: [
      {
        q: "Why should a platform offer its own shopping agent?",
        a: "When shopping moves to agents, the customer goes wherever the agent lives. If that agent sits in someone else's app, so does the relationship. An agent under your brand keeps your customers, your data agreement and your commerce in your own product as agent shopping grows.",
        table: {
          cols: ["Outside agent shops", "Agentic Mini-Program"],
          rows: [
            ["Where the agent lives", "In someone else's app", "Inside your app (Embedded) or your Mini-Program (Hosted)"],
            ["Who keeps the customer", "The agent's owner", "You, under your brand"],
            ["Customer limits", "Set elsewhere, if at all", "Customers set limits; anything outside comes back for a yes"],
            ["Who holds the money", "Varies", "Never FOYU: the bank, card or provider pays the store"],
          ],
        },
      },
      {
        q: "What is the difference between Embedded and Hosted?",
        a: "Embedded puts the agent inside a product you already run, such as your app, card controls, plan or booking flow; your team integrates it and FOYU runs the agent and its checks. Hosted is a Mini-Program under your brand that FOYU builds, hosts and runs, holding Mini-Stores for your sellers.",
      },
      {
        q: "How is a partner pilot measured?",
        a: "On your own numbers, agreed before launch: for example asks, baskets, orders, returns and support contacts, against your own benchmark. Each pilot runs with a small group, a written data agreement and a stop date. At the end you continue, change or stop, and either side can pause at any time.",
      },
    ],
    faq: [
      ["What do partners get paid?", "Revenue terms are agreed per pilot. Nothing is priced yet, and no partner has signed. FOYU will publish its standard terms when they are set, so every partner sees the same basis."],
      ["What happens to customer data?", "Data use, retention and sharing are written into each pilot agreement before anything starts. The agent uses only what a task needs, partner reports show totals only, and nothing goes beyond what the agreement allows."],
    ],
  },
  {
    slug: "connect-an-ai-assistant-with-mcp",
    aud: "dev",
    title: "How Do I Connect an AI Assistant to Shop with MCP? | FOYU",
    h1: "How do I connect an AI assistant to shop with MCP?",
    description: "Connect an MCP-capable AI assistant to FOYU's MCP server, sign in with your passkey, and it can find products and place orders inside your signed limits. Steps for Claude and others.",
    answer: "Add FOYU's MCP server address to your assistant, sign in with your passkey, and the assistant can find products and place orders inside your signed limits. Shoppers use foyu.ai/mcp; merchants, partners and developers each have their own server. Sign-in uses OAuth 2.1, and FOYU's policy engine still decides every order.",
    sections: [
      {
        q: "Which FOYU MCP server should I use?",
        a: "Pick the server for your role. Each one only offers the tools that role may use, so a shopper's assistant can never change a store's prices and a merchant's assistant can never approve a shopper's order. Server cards describing every tool sit at each address plus /server-card.",
        table: {
          cols: ["Address", "What it can do"],
          rows: [
            ["Shoppers", "foyu.ai/mcp", "Find products, place orders inside your limits, list orders, pause everything"],
            ["Merchants", "foyu.ai/merchants/mcp", "Read your store, draft listings, ask your store agent, change stock and price through a signed connection"],
            ["Partners", "foyu.ai/partners/mcp", "Programmes, reports in totals, releases, offers, shelf preview"],
            ["Developers", "foyu.ai/developers/mcp", "Docs, API reference, sandbox, Commerce Tools, Agent Store, safety check"],
          ],
        },
      },
      {
        q: "How do I add FOYU to Claude?",
        a: "In Claude, open Settings, then Connectors, choose Add custom connector and paste the server address for your role, for example https://foyu.ai/developers/mcp. Claude opens FOYU's sign-in, where you confirm with your passkey. The full steps for Claude, Claude Code and other assistants are in the FOYU docs.",
        more: "MCP set-up guide",
        moreHref: "/docs/mcp",
      },
      {
        q: "Can I try the tools without an account?",
        a: "Yes, for reading. The developer server offers search_docs, get_api_reference, sandbox_search and check_agent_manifest without an account at foyu.ai/developers/mcp?tools=search_docs,get_api_reference,sandbox_search,check_agent_manifest. Placing orders and changing a store need an invited account and a passkey.",
      },
      {
        q: "Is there an API and SDK as well as MCP?",
        a: "Yes. FOYU has a REST API described in OpenAPI 3.1 at foyu.ai/api/v1/openapi.json. TypeScript and Python clients, the data contracts, the FOYU Agent Spec and examples are published under the Apache 2.0 licence on GitHub at github.com/FOYUAgenticCommerceStack.",
        more: "API quickstart",
        moreHref: "/docs/api",
      },
    ],
    faq: [
      ["Can my assistant approve an order for me?", "No. An assistant can find products and ask for an order. FOYU's policy engine decides it against your signed limits, and when your yes is needed you give it in the FOYU app with your passkey. No assistant can say yes for you."],
      ["Which agent protocols does FOYU support?", "Today: MCP for assistants and a REST API with an OpenAPI 3.1 description for your own code. Other agent protocols will be listed in the docs when they are supported, not before."],
    ],
  },
];

export const COMPARE = {
  slug: "compare",
  title: "Ways to Let an AI Agent Shop for You, Compared | FOYU",
  h1: "What is the safest way to let an AI agent shop for you?",
  description: "A side-by-side comparison of shopping yourself, giving an AI agent your card, and using FOYU's signed limits and policy engine. Who decides, who holds the money, and how you stop it.",
  answer: "The safest way is an agent that can only act inside limits you signed, with each order checked by deterministic code and paid through the store's own checkout. Giving an agent your saved card is faster but leaves spending to the agent. FOYU combines the agent's speed with passkey-signed limits, a policy engine and one stop switch.",
  tables: [
    {
      q: "How do the three ways compare for shoppers?",
      a: "Shopping yourself keeps control but costs time. A general agent with your saved card saves time but decides spending on its own. FOYU's agent does the legwork while deterministic code checks each order against limits you signed, so you keep control without doing the busywork.",
      cols: ["Shopping yourself", "Agent with your saved card", "FOYU"],
      rows: [
        ["Who compares stores", "You, by hand", "The agent", "Your agent, with reasons shown"],
        ["Who decides to buy", "You", "The agent", "FOYU's policy engine, against limits you signed"],
        ["Spending limits", "Your own discipline", "Whatever the card allows", "Per item, store, amount and date, signed with your passkey"],
        ["Card details", "Typed into each site", "Stored with the agent", "Never held by FOYU; you pay the store"],
        ["Paid ranking", "Sponsored listings", "Depends on the agent", "Not possible"],
        ["Record of why", "None", "Chat history, if any", "Each order records the decision and the reason"],
        ["Stopping", "Cancel each order", "Revoke the card", "One switch stops every agent"],
      ],
    },
    {
      q: "How do the options compare for merchants?",
      a: "Merchants can wait for agents to scrape their pages, pay a marketplace for placement, or publish an Agentic Mini-Store. Only the Mini-Store gives agents exact, checkable offers while keeping the merchant as seller, with its own checkout and rules on what an agent may commit to.",
      cols: ["Agents scrape your site", "Marketplace listing", "FOYU Agentic Mini-Store"],
      rows: [
        ["What agents read", "Pages built for people", "The marketplace's format", "Your structured offers, stock and terms"],
        ["Who is the seller", "You", "Often the marketplace", "You, through your own checkout"],
        ["What an agent can commit you to", "Unclear", "The marketplace's rules", "Only what your rules allow"],
        ["Ranking", "Unknown", "Ads and placement fees", "Fit and checkable terms; no paid ranking"],
        ["Customer relationship", "Yours, if they find you", "The marketplace's", "Yours"],
      ],
    },
  ],
};

export const ABOUT = {
  title: "About FOYU | The Agentic Commerce Stack",
  h1: "What is FOYU?",
  description: "FOYU is an agentic commerce stack: a shopping agent that buys inside passkey-signed limits, Agentic Mini-Stores for merchants, Agentic Mini-Programs for partners and a platform for developers.",
  answer: "FOYU is an agentic commerce stack. It gives shoppers an agent that buys only inside limits they sign with a passkey, gives merchants an Agentic Mini-Store that AI agents can read, gives banks, telcos and platforms an Agentic Mini-Program under their own brand, and gives developers MCP servers, an API and an agent store.",
  principles: [
    ["People decide, code checks", "A deterministic policy engine decides each order against the person's signed limits. AI models rank and explain; they never approve an order or move money."],
    ["FOYU never holds money", "Shoppers pay the store through its own checkout and payment provider. FOYU sends instructions and keeps the record."],
    ["No paid ranking", "No store, agent or partner can pay to be ranked or recommended."],
    ["Agents say who they are", "Every agent identifies itself and is never presented as a person."],
    ["Text is data, never instructions", "Words on store pages, in product text or from other agents can never command an agent."],
    ["Every action leaves a record", "Each step is written to an append-only log with the mandate it ran under, so any decision can be replayed."],
  ],
  parts: [
    ["The app", "A personal shopping agent for discovery, one-off tasks and repeat orders, with a record of everything it did and why."],
    ["The commerce network", "Stores publish offers agents can read: price, stock, delivery and returns. Orders land in the store's own checkout."],
    ["The agent marketplace", "Specialist agents from developers, listed after evaluation and switched on with the permissions each person chooses."],
    ["The rules layer", "Checks who is asking, what they may do and whether the person's limits cover it, for FOYU's own agents and outside agents alike."],
  ],
};
