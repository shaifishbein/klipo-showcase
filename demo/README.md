# Small, runnable example: offer comparison guardrail

[Back to project overview](../README.md)

This **portfolio-only, AI-assisted illustrative example** is newly written for the showcase. It is not copied from Klipo's production code and does not implement its real matching pipeline. It uses fictional offers, requires no API keys, and makes no network requests.

The example shows one principle: only compare offers whose brand, model and key variant are all explicitly known and agree. Missing identifiers are routed to review rather than guessed. A conflicting variant is excluded even when its price is lower.

## Run

Node.js 20+; no dependencies to install.

```bash
node --test demo/compare.test.mjs
node demo/example.mjs
```

Run from the repository root. Read [compare.mjs](compare.mjs), [compare.test.mjs](compare.test.mjs) and [example.mjs](example.mjs).

This minimal example does not perform search, LLM classification, real confidence scoring, currency conversion, retailer verification or deduplication across messy identifiers. It exists to demonstrate a testable guardrail, not to represent the full product.
