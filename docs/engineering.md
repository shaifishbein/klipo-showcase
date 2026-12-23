# Engineering case study

**Klipo and Klipo Admin · Independent project by Shai Fishbein · 23 December 2026**

[Back to overview](../README.md)

## 1. The problem

Retailer offers are heterogeneous. Titles may differ in language, punctuation or model description; two listings with similar names may represent different capacities, generations or variants. A price comparison is useful only if the products are actually comparable.

## 2. Design choices

| Decision | Rationale |
| --- | --- |
| AI-assisted intent interpretation | Natural-language input is more flexible than fixed categories alone. |
| Structured, deterministic validation | An AI classification is not proof of product identity; strong identifiers and attributes matter. |
| An uncertainty path | An ambiguous result should not silently enter an exact comparison. |
| Offer grouping and price ranges | Make the comparison readable while preserving the distinction between a canonical product and the retailers' offers. |
| Controlled provider calls | Caching, quotas and an explicit stop mechanism reduce the risk of unexpected API usage. |
| Separate Admin application | Management actions, visibility and diagnostics have different users and responsibilities from shopping. |

## 3. System design

```mermaid
flowchart TB
    U[Shopper PWA] --> S[Application API]
    A[Admin PWA] --> M[Authorized management API]
    S --> E[Search and matching pipeline]
    E --> P[External search and AI providers]
    E --> D[(Application and search data)]
    M --> D
    M --> Q[Provider policy and visibility controls]
    Q --> E
    M --> L[Audit trail]
```

This is an intentionally simplified system diagram. The independent test architecture uses Cloudflare Workers, D1 and Better Auth alongside the React/TanStack application. The project is still migrating from its initial Base44 platform; the diagram is not a claim that production migration has finished.

## 4. Validation strategy

- **Functional and regression testing:** check the behavior of small modules and the integrated application as requirements evolve.
- **Search quality:** separately measure relevance, clearly incorrect matches and preservation of correct matches; avoid selecting rules solely on the evaluation data used to tune them.
- **Security and access:** test invitation flow, role enforcement on the server, and rejection of unauthorized management requests.
- **Operations:** test budget limits, stop controls and audit records, including uncertain outcomes when a dependent service cannot confirm a change.
- **User experience:** responsive UI and browser checks; real-device and live-provider testing are release gates.

On 23 Dec 2026 the internal status reported 1,041 passing unit tests, 45 passing browser tests, and 16 separately passing design checks for that day's development cycle. A full live-search acceptance run on an independent set, deployed-engine administration checks, real-phone verification and a verified production migration are outstanding. Automated tests are not a substitute for those checks.

## 5. My contribution

I own the product and system requirements, define acceptance criteria, choose and review integrations, prioritize defects, and manage the iteration and validation process. I use Claude Code, VS Code, GitHub and other AI-assisted tools to implement and review the project. I work with isolated environments and documented decisions so that changes can be checked before deployment.

The public repository deliberately separates the project description and illustrative example from the private application source.

## 6. Further review

The [public example](../demo/README.md) shows a small, reproducible matching guardrail principle using synthetic offers. It is not the Klipo search engine. I can explain the system design, evaluation decisions and current engineering tradeoffs in an interview.
