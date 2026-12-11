<!-- Thanks for the change. Keep the title short and imperative. -->

## What and why

<!-- What changes, and the problem it solves. Link the issue: Fixes #123 -->

## How it was tested

- [ ] `node scripts/check-site.mjs` passes locally
- [ ] New or changed behaviour has tests (no test skipped or weakened)

## Guardrails

- [ ] Test mode only: no live key, live mode or live-money switch
- [ ] No secret committed; any new variable is documented in `.env.example`
- [ ] The model never sets allow, approves an order or moves money
- [ ] Text from stores, pages and agents is treated as data, never instructions (G6)
- [ ] Every new action writes an event with a mandate id and an idempotency key
- [ ] A contract change, if any, went to `@foyu/schemas` in FOYU-POC first

## Docs

- [ ] README or docs updated where behaviour changed
- [ ] Copy claims only what is built (checked with `foyu-claim-guard`)
