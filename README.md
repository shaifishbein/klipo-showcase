<div align="center">

# Klipo

### AI-assisted shopping & price comparison

**Independent product and engineering project by Shai Fishbein**  
Industrial Engineering & Management · Intelligent Systems · Ben-Gurion University

**November 2026 – present · Internal development and testing (v0.1)**

[Product](#klipo--the-shopper-experience) · [AI workflow](#how-a-search-works) · [Admin](#klipo-admin--the-operations-console) · [Engineering](#engineering--validation) · [Code example](demo/README.md)

</div>

---

## At a glance

Klipo helps shoppers in Israel compare offers for the **right product**, rather than simply finding the cheapest result for a search term. It combines AI-assisted interpretation of natural-language queries with structured product matching, external search APIs and price comparison.

I am building both **Klipo**, the consumer-facing application, and **Klipo Admin**, the operational companion used to manage users, monitor provider usage and investigate problems. I own the product requirements, workflow design, integration decisions, prioritization and validation, using AI-assisted development tools throughout the engineering process.

## Klipo — the shopper experience

<div align="center">
<a href="assets/home.webp"><img src="assets/home.webp" width="100%" alt="Current Klipo home screen, natural-language search and shopping categories"></a>

<sub>Klipo home screen · current view supplied by the product owner, 23 Dec 2026.</sub>

</div>

### Search to comparison — Dyson V15 Detect

<div align="center">
<a href="assets/dyson-search.webp"><img src="assets/dyson-search.webp" width="281" alt="Dyson V15 Detect query with 20 product results"></a>
<a href="assets/dyson-comparison.webp"><img src="assets/dyson-comparison.webp" width="281" alt="Selected Dyson V15 Detect Absolute model and comparison across 14 stores"></a>

<sub>Search results → selected model → comparison across fourteen stores, as shown in the captured example.</sub>

</div>

The search view groups candidate products and variants. Selecting a specific model opens its own comparison view, with a minimum listed price, the number of stores offering the model, and a short price insight.

### More examples

<div align="center">
<a href="assets/coffee-search.webp"><img src="assets/coffee-search.webp" width="384" alt="Coffee machine search with category and brand filters and 69 results"></a>
<a href="assets/washer-store-offers.webp"><img src="assets/washer-store-offers.webp" width="369" alt="Washing machine offers listed by retailer, from lowest price"></a>

<sub>Left: coffee machine search with filters and 69 products. Right: washing machine retailer-level offers, sorted by price.</sub>

</div>

*Screenshots of previously captured search outputs provided by the product owner. Prices, discounts, store counts and stock indications reflect the captured examples, not independently verified current listings.*

- Natural-language search in Hebrew and an RTL interface.
- Category-based browsing, filters and product cards with price ranges.
- Results organized around product identity rather than unstructured links.
- A responsive experience designed for desktop and mobile, with separate installable test applications.

| Product challenge | Engineering approach |
| --- | --- |
| Ambiguous shopping requests | AI-assisted intent and category interpretation; clarification when needed |
| Similar products that are not identical | Product identity and variant checks; separate uncertain matches |
| Inconsistent retailer data | Normalize and group offers; compare prices only within the correct product identity |
| Operational reliability | Provider limits, access controls, diagnostics and an audited admin workflow |

## How a search works

The central engineering challenge is **entity resolution**: recognizing that different listings can describe the same item, without incorrectly merging variants or unrelated products.

```mermaid
flowchart LR
    A[Shopper query] --> B[AI-assisted intent]
    B --> C{Clear enough?}
    C -->|No| D[Ask for clarification]
    C -->|Yes| E[Search providers]
    D --> B
    E --> F[Normalize offers]
    F --> G[Identity and relevance checks]
    G --> H[Comparable candidates]
    G --> I[Uncertain matches]
    H --> J[Grouped price comparison]
```

AI interprets the query and helps categorize results; deterministic checks are used to constrain matches and avoid treating different models, sizes or variants as identical. Uncertainty is surfaced rather than hidden. Cached responses and provider budgets are part of the architecture to manage latency and cost.

*Conceptual workflow, not a disclosure of the proprietary implementation.*

## Klipo Admin — the operations console

A dedicated administrative application helps me manage the product instead of relying on raw logs or the consumer interface. The latest internal build brings seven modules into a unified, dark RTL workspace.

<div align="center">
<a href="assets/adminusers.png"><img src="assets/adminusers.png" width="49%" alt="Klipo Admin prototype user management and invitations"></a>
<a href="assets/admincosts.png"><img src="assets/admincosts.png" width="49%" alt="Klipo Admin prototype provider usage and budget controls"></a>

<sub>Approved Admin design prototype, captured 22 Dec 2026 · demonstration accounts and illustrative usage figures; the latest implemented screens are undergoing validation.</sub>

</div>

| Module | Purpose |
| --- | --- |
| Overview | Identify issues that require attention |
| Users & invitations | Manage invite-only access and user status |
| Providers & costs | Monitor quotas and paid API usage; stop new paid calls |
| Hidden items | Hide and restore problematic products, offers or images |
| Retailers | Review retailer records |
| Activity log | Trace administrative actions and their outcomes |
| Version & diagnostics | Inspect build and operational status |

The Admin is designed with server-side authorization, explicit action outcomes, auditability and budget protection. The 23 December internal build includes live propagation of certain administrative changes to the shopper view; tests against the deployed search engine remain part of the pre-beta work.

[View mobile Admin design](assets/adminmobile.png)

## Engineering & validation

**Stack:** JavaScript · React · TanStack Router/Start · Node.js · Cloudflare Workers and D1 · Better Auth · REST APIs · AI model integration · Playwright · Git/GitHub

The project started on Base44. I am working toward an independent Cloudflare-based architecture, with separate consumer and administrative applications, isolated test data, and controlled access.

### Latest recorded internal validation

| Area | Result |
| --- | --- |
| Unit testing | 1,041/1,041 passed |
| Browser testing | 45 passed |
| Design checks | 16 passed separately |

*Reported in the project's development status for 23 Dec 2026, internal trial build. These are local test results, not production reliability or search-accuracy claims.*

The release process uses documented requirements, separate development branches, peer/AI-assisted review, regression tests and explicit acceptance gates. Search relevance and false matches are measured separately from automated test success. Quality thresholds have not yet been demonstrated on an independent evaluation set.

[Engineering case study](docs/engineering.md) · [Runnable public example and tests](demo/README.md)

## Current stage

- **v0.1 — internal development and testing:** shopper application and the seven-module Admin build; cloud test environment set up with controlled access.
- **v0.2 — planned closed beta:** ten invited users, after independent search-quality evaluation, real-provider and device verification, migration/rollback checks and the remaining release requirements.
- **v0.3 — post-beta roadmap:** broader product capabilities, subject to learning from the beta.

The latest Admin build is not yet deployed to the cloud test environment. The full Base44 migration and production release are not complete.

## About this repository

This is a recruiter-facing portfolio snapshot, dated **23 Dec 2026**. It contains approved-design test screenshots, a high-level engineering description and a self-contained illustrative code example. Production source, internal data, credentials and private deployment URLs are not published.

**Shai Fishbein** · B.Sc. Industrial Engineering & Management, Ben-Gurion University · Intelligent Systems specialization · [GitHub profile](https://github.com/shaifishbein)
