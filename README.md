[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/khaliefk/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/khaliefk/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Bargain Board — Black Friday 2026 deal finder

A static deal-finder site of real Black Friday and Cyber Monday deals, built
for [make.fun's Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).

**31 deals from 7 stores** (Amazon, Best Buy, Walmart, Target, Hulu, HBO Max,
Peacock), every one found and checked on **27 November 2026, 11:30 UTC** —
Black Friday itself. Each deal shows the product, the store, a link to the
product at that store, the sale price, the usual price, the discount, when
its price was checked and where it was read, plus an honest verdict:
**NEW LOW**, **STRONG DEAL**, or **ROUTINE SALE**.

## How it works

- Search the deals, or filter by category, store and minimum discount; sort
  by biggest % off, most dollars saved, price or name.
- Open any deal for its own page: the verdict explained, how the price was
  checked, and the link to buy it at the store.
- The site is plain static files under `app/` — no build step, no network
  requests. Run it with `node serve.ts` and open http://localhost:8080.

## Where the prices came from

Every price was read on 27 November 2026 from a deals source that names the
store and the price, and each deal's card names that source:

- The Verge, "The best Black Friday deals we've already found" (27 Nov 2026)
- TradingView, "Black Friday 2026 Tech Deals" (27 Nov 2026)
- BeeBulletin, "Black Friday Deals 2026 Live Today" (27 Nov 2026)
- Inksight, "5 Best Black Friday Kitchen Deals 2026" (prices checked 26 Nov 2026)
- Popular Science, "200+ Amazon Black Friday deals worth buying" (24 Nov 2026)
- Tom's Guide via TechResearchOnline, "Black Friday Sales 2026" (25 Nov 2026)
- AppleScoop, "Black Friday 2026 electronics deals" (22 Nov 2026)

No product, store, price or link was listed that no store or deals source
showed when it was checked. Prices can change by the hour; check the price
at the store before you pay.

## Layout

- `app/index.html` — the shell (masthead, app mount, footer)
- `app/style.css` — all of the site's styling
- `app/data.js` — the 31 checked deals and the price helpers
- `app/render.js` — deal cards, the detail page and the stats strip
- `app/filters.js` — search, filter and sort
- `app/main.js` — hash routes and toolbar wiring
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to
  `/output` and writes `dossier.json`
- `screenshots/` — 3 desktop + 1 phone render of the site's own code
