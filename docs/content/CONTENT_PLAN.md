# Content plan — avantime.lv

Source of truth for the content-filling process. Human-readable plan:
https://claude.ai/artifact/XdwGJC6kRkZsN7wrJjcgMg

## Rules

- Facts only from the old avantime.lv or from the owner's answers. No invented prices,
  client counts, client names or cases.
- Every page is written in lv, ru and en. Texts go through a PR into `fix/ponytail-audit`.
- After a PR is merged, texts are re-entered in Strapi on the local stand
  (`seed-pilot.js` never overwrites existing CMS pages).
- Screenshots come only from the owner's own 1C configurations after
  anonymization (processing to be built from their XML configuration export).

Statuses: `queued` · `needs-input` · `needs-decision` · `in-review` · `published`

## Confirmed facts (2026-11-30)

- "One of the first 1C franchisees in Latvia", "more than 25 years" (owner, 2026-12-01; old site said 20+).
- Accounting: Latvian legislation, VAT declaration, ECB rates, counterparty fill by reg. number.
- Trade Management: wholesale/retail/commission, several legal entities, payment calendar,
  scanners, discount cards, serial numbers, web client.
- Phone +371 29268089, email info@avantime.lv, office Kalnciema 87, Riga, LV-1046 (no opening hours published).
- Products sold now: Enterprise Accounting, Trade Management, WMS (address warehouse), UPP, CRM, Document Flow, Agent+.
- Prices and number of clients: not published (no source).

## Base configurations (owner, 2026-11-30)

Pages name only Avantime's own Latvian product versions (e.g. «Управление торговлей 1.3») and never
say they are reworked Russian configurations (owner, 2026-12-01). Version numbers are not shown in visible page text either
(owner, 2026-12-01; the trade page already hides " 1.3" at render). The base configuration below is an
internal source only: purpose and general capabilities may be taken from its public description; Avantime-specific features come
from the owner separately and are added later.

| Site product | Base configuration | Notes |
|---|---|---|
| Enterprise Accounting | 1C:Бухгалтерия предприятия 1.6 (Russian) | Public name «Бухгалтерия предприятия»; Avantime Latvian version is also 1.6 (owner, 2026-12-01), not shown in page text. Do not mention 1.6 on the site |
| Trade Management | 1C:Управление торговлей 10.3 (Russian) | Public name «Управление торговлей 1.3». Do not mention 10.3 on the site |
| WMS / Address Warehouse | WMS Кортес | Public name «конфигурация Адресный склад» only; specifics from the owner later |
| Agent+ | Agent Plus | Works almost 1:1 as the original, except the exchange with Trade Management |

## Run order

Scheduled runs (Tue and Fri, morning Riga time) take pages in this order: extend 1–2 (PR #27) with base-configuration capabilities, then 3, 4, 5, 6, 7, 8, 9, 13, 15, 14, 10, then 11–12 after the owner decides. Pages waiting only for screenshots are still written; screenshots are added in a later PR.

## Pages

| # | Page | Route | Wave | Status | Needed from owner | PR |
|---|------|-------|------|--------|-------------------|----|
| 1 | Enterprise Accounting | /solutions/buhgalteriya-predpriyatiya | 1 | in-review | Review PR; 3–4 screenshots: document journal, VAT declaration, counterparty by reg. no. | #27 |
| 2 | Trade Management 1.3 | /solutions/ut-1-3 | 1 | in-review | Review PR; screenshots: customer order, payment calendar, discount cards / serial numbers | #27 |
| 3 | Contacts | /contacts | 1 | in-review | — (address, phone, email; no hours) | #28 |
| 4 | Home (hero proofs + footer address) | / | 1 | in-review | — | #28 |
| 5 | Manufacturing Enterprise Management (UPP) | /solutions/upravlenie-proizvodstvennym-predpriyatiem | 1 | in-review | Avantime specifics; screenshots later | #28 |
| 6 | Address Warehouse (WMS) | /solutions/adresny-sklad | 1 | in-review | Public name «конфигурация Адресный склад», never Кортес (owner 2026-12-11); screenshots later | #28 |
| 7 | 1C:Enterprise Platform | /solutions/platform-1c-predpriyatie | 1 | in-review | — | #28 |
| 8 | Agent+ and mobile sales | /solutions/agent-plus | 1 | in-review | Whose product, which devices (asked during the run); 2–3 app screenshots | |
| 9 | 1C implementation and development | /solutions/1c | 2 | in-review | — | |
| 10 | Integrations & EDI, Cloud, Portals, AI | /solutions/{integrations,cloud,portals,ai} | 2 | needs-input | One real example per section (task + result, no client name) | |
| 11 | 1C support / ITS (old site page) | new | 3 | needs-decision | Page needed? ITS offered, support format | |
| 12 | About / 1C partner (old site pages) | new | 3 | needs-decision | Page needed? Year founded, partner status, certificates | |
| 13 | CRM | new (/solutions/crm) | 2 | queued | Which CRM configuration; screenshots later | |
| 15 | Document Flow | new (/solutions/dokumentooborot) | 2 | queued | Which configuration; screenshots later | |
| — | Wholesale, retail, car service, transport/TMS | — | — | dropped | Not sold now: old URLs stay as 301 redirects only | |
| 14 | Knowledge base (3 articles) | /knowledge | 2 | queued | — (check lv/en coverage) | |

Blog and cases stay hidden until real material exists (decision 2026-11-02).

## Log

| Date | Change |
|------|--------|
| 2026-12-11 | Run 4: 1C implementation — description adds company facts (lv/ru/en). Existing stage texts kept. |
| 2026-12-08 | Run 3: WMS — lead adds company facts and receiving/put-away/picking/stocktaking with data terminals; SEO updated. Product name «Кортес» not used until owner confirms. Agent+ — integration text says Avantime configures the exchange with Trade Management. |
| 2026-12-04 | Run 2: UPP — lead/card/approach/SEO now present UPP as sold to new clients (planning → purchasing → output → costing in one database) plus company facts; Platform — approach text adds the 25-years sentence. Owner rules from 2026-12-01: no Russian base, no version numbers in text. |
| 2026-12-01 | Run 1: PR #27 extended with base configurations (BP 1.6, UT 10.3; label «1.3» kept until owner answers). Contacts: office block with address, phone, email. Home: hero proofs «one of the first 1C franchisees in Latvia», «25+ years with 1C» (owner corrected from 20+); footer address. |
| 2026-11-30 | Owner: name base configurations on pages (BP 1.6, UT 10.3, WMS Кортес, Agent Plus); general capabilities may come from their public descriptions. PR #27 pages to be extended with base-configuration capabilities. |
| 2026-11-30 | Owner answers: schedule Tue+Fri approved, office address, current product list. Screenshots will come from the owner's own configurations after an anonymization processing is built from their XML configuration export. |
| 2026-11-30 | Plan created; facts above confirmed by owner. |
