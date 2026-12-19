# InstantHelp FastDispatch site: implementation plan

**Goal:** build the approved site as static pages in this Next.js 16 project.
**Spec:** `docs/superpowers/specs/2026-12-19-instanthelp-site-design.md`
**Architecture:** content lives in typed data (`src/lib`), pages are server components, and the callback
form is the only client component. No new dependencies; tests use Node's built-in runner.

## Constraints

- No invented reviews, statistics, accreditations or arrival times.
- Referral disclosure on every page (in the footer, rendered by the root layout).
- Yellow is reserved for call actions. Gas warning uses red.
- `params` is a Promise; `next/image` uses `preload`, not `priority`.

## Review focus

- Placeholder phone number must never become a `tel:` link.
- Postcodes typed in lower case or without a space are accepted.
- Phone numbers typed with spaces or +44 are accepted.
- A valid form must say nothing was sent, never "logged".
- An unknown service URL returns a 404.

## Tasks

- [x] 1. `src/lib/site.ts` (`PHONE_DISPLAY`, `telHref(display): string | null`) and `src/lib/callback.ts`
      (`validateCallback({service, postcode, phone}): Errors`), test-first in `tests/`.
- [x] 2. `src/lib/services.ts`: the seven services, with copy, questions, safety steps and photo.
- [x] 3. Layout, fonts, colour tokens, header, footer, call button, phone call bar.
- [x] 4. Home, service, how it works, contact, privacy, terms, not-found pages.
- [x] 5. Verify: tests, lint, type check, production build, then every page in a browser at phone and
      desktop widths, the form, keyboard focus, and the 404.
