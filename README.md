[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/ahmed1813544/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ahmed1813544/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealHunt — Black Friday 2026 Deal Finder

A working Black Friday deal finder: **55 real deals**, each checked on Black Friday itself (Friday 27 November 2026) at the store named on the card, or in a deals roundup that names that store.

Every deal card shows the product, the store, a link to the product at that store, the sale price, the usual price, the discount, when the price was checked, where it was read — and an honest verdict: **new all-time low**, **strong price**, or **routine sale**, with the evidence for the call in plain words.

## Find a deal

- **Search** by product, store or category
- **Filter** by category (TVs, Laptops, Audio, Phones & Wearables, Smart Home, Gaming, Home & Kitchen, Toys), by store (Amazon, Best Buy, Walmart, Samsung), and by minimum discount (25% / 40% / 50% off)
- **Sort** by biggest discount, biggest saving in dollars, or price low-to-high / high-to-low
- A **price-comparison note** on cards where the same deal is live at more than one store

## How the deals were checked

On 27 November 2026 the prices were read at the store or in a deals roundup naming the store — 9to5Mac, MacRumors, The Gadgeteer, AppleInsider, GamesRadar, FullCleared, Popular Science, Redmond Pie, Bee Bulletin, Home Stuff Reviews, Bargain Hunter, Pete Matheson, AppleScoop and Smart Home Gen. Two prices were read on the store's own page that day: the TCL 55" QM6K at Best Buy and the Samsung Frame Pro 85" at Samsung.com. The "was" price is the list or reference price the source quoted, and the discount is computed from the two prices. Where the "was" price is the maker's reference price rather than a recent street price, the card says so.

## Run it

The site is plain static files under `app/` — no build step, no network requests at runtime:

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Files

- `app/index.html` — the page
- `app/styles.css` — the look (system fonts only)
- `app/deals.js` — the 55 checked deals, with source and evidence for each
- `app/finder.js` — search, filters, sorting and card rendering
- `main.ts` — the hand-in program
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — real renders of the site in a browser

MIT licensed. Prices change fast on Black Friday — check the store page before you buy.
