# InstantHelp FastDispatch website: design

Status: approved in conversation, 2026-12-19.
Content source: https://share.gemini.google/7LoeKjr0RTh9 (a Gemini Canvas prototype).

## Intent

Rebuild the prototype as a real website in this Next.js project. Same content, but it must look
designed by a person rather than generated, use real photographs, and have proper pages.
Working assumption (stated to the owner, not corrected): it turns Google Ads clicks into phone
calls from stressed people on their phones.

## Goals

- Calling is the most obvious action on every page, at every screen size.
- Each of the seven services has its own landing page and URL.
- The referral-service disclosure is on every page.

## Non-goals

- No callback back end, CMS, analytics or booking system.
- The prototype's "Google Ads landing page switcher" is dropped.

## Anti-goals

- Generic generated look: glowing gradients, pill badges, rows of identical icon cards.
- Invented reviews, statistics, accreditations or arrival times.
- Photos of posed people who could be mistaken for the company's staff.

## Pages

Home, seven services (plumbing, locksmith, boiler, pest control, drains, breakdown, windscreen),
how it works, contact, privacy, terms.

- **Home:** large photo with "Need emergency help right now?" and the number; the seven services as a
  photo-led list; how a call works; common questions; callback form.
- **Service:** own photo, problem list, questions, and a "while you wait" safety panel. The boiler
  page shows the National Gas Emergency number, 0800 111 999, near the top.
- **Phones:** a call button fixed within thumb reach.

## Look

A well-kept British trade van: warm off-white, deep bottle green, signal yellow kept for call
buttons, chunky signwritten headlines.

## Approaches

1. **Photo-led trade-van identity (chosen).** Distinctive and credible; depends on good photos.
2. Restyle the prototype's navy and orange layout. Quicker, but keeps the look the owner rejected.
3. Illustration-led. Distinctive, but the owner asked for images, and it reads less real in an emergency.

Photos: free-licence stock (chosen) over the owner's own photos, which would need supplying. Photos
are downloaded into the project, with sources recorded.

## Placeholders

- The phone number (0800 XXX XXXX) is set in one place. While it is a placeholder it must not
  produce a broken dial link.
- The callback form validates entries, then says clearly that it is not connected and nothing was
  sent. It never claims a callback was logged.
- Privacy and terms are drafts, marked as needing review before launch.

## Left to the builder

Typefaces, exact colours, photo selection, motion (restrained, honouring reduced-motion), file layout.

## Changes asked for after the first build

- The owner's logo replaces the text wordmark; its navy (#001a46) and orange (#ff6600) replace the green
  and yellow. Orange buttons carry navy text, because white on this orange is too faint to read.
- Every service is linked from a menu bar on every page; it scrolls sideways on phones.
- Tighter type and spacing throughout.
- New pages: what it costs, emergency advice. New sections on the home and service pages.
