# Dine-in deals page: design

Status: approved in conversation, 2026-12-25.
Layout reference: https://www.groupon.co.uk/vouchers/food-and-drink (ideas only; no text, photos or deals copied).

## Intent

A `/dine-in` page listing restaurant dine-in deals with prices in pounds, so visitors ring to book.
The reason (more calls) is an assumption stated to the owner.

## What it does

- Nine deal cards: photo, name, who it's for, what's included, old price struck through, new price, % off.
- The % off is always calculated from the two prices, never typed in.
- Filter by British, Indian, Italian or Afternoon tea. Sort by price or biggest saving.
- "Call to book" uses the site's existing phone number.
- How it works, common questions, and a "Dine in" link in the header and footer (not the emergency menu bar).

## Honesty rules

- The owner has no real deals yet, so every card is marked "Sample" and the page says so. Each deal has
  its own `sample` flag in `src/lib/deals.ts`; the notices disappear once no sample deals are left.
- No restaurant names, ratings, review counts or countdown timers until there is real data.
- While samples are listed, the page is `noindex` so search engines don't show them as offers.

## Non-goals

Online payment, booking, map, location search.

## Approaches

1. **Page inside this site, deals in one typed file (chosen).** Matches the existing services pattern.
2. A database or CMS. Not worth it for nine deals.
3. A separate food-branded site. More work, and not asked for.

## Plan

- [x] `src/lib/deals.ts`: deals. `src/lib/deal-tools.ts`: `percentOff`, `formatPounds`, `selectDeals`, tested first.
- [x] `src/components/deal-list.tsx`: filter, sort and cards (client component).
- [x] `src/app/dine-in/page.tsx`, header and footer links, photo credits.
- [x] Verify: tests, lint, types, build, then phone and desktop in a browser.
