# Springhill Website — updating dates and visitor information

This checklist is for future updates to the live church website.

## Adding a confirmed special event or BLAST date
1. Edit `lib/events.ts`, in the `events` array, adding one event object using an existing event as a template.
2. The `expires` date should have the date of the event, in the form `YYYY-MM-DDT23:59:59Z`. It is used as a **calendar-date marker**, not the exact event time. For example, an event on December 18, 2026 uses `new Date('2026-12-18T23:59:59Z')`.
3. Verify the weekday in `fullDate`, as well as `month`, `day`, `time`, `location`, `description`, `body` and `gcalUrl`. Never publish an unconfirmed date.
4. Save and deploy. The homepage upcoming-events panel, the Events page and the monthly calendar now read from the **same source**. Future event dates are not manually duplicated in `EventCalendar.tsx`.
5. Only add an `OVERRIDES` date in `components/EventCalendar.tsx` when a special service **replaces** the usual Sunday schedule. Do not create a second overlapping event for the same date.

## Service times
- Regular Sundays: 10 AM and 6 PM, except the first Sunday (single 2 PM Friends & Family service).
- Wednesdays: 7:30 PM.
- Monday prayer or other prayer gatherings: **as announced** (often Monday at 7 PM), not an automatic weekly recurrence.
- Verify any permanent schedule change before updating `app/page.tsx`, `app/new-here/page.tsx`, `components/Footer.tsx`, `app/prayer/page.tsx`, `app/events/page.tsx` and the website's structured metadata in `app/layout.tsx`.

## Giving
`app/give/page.tsx` uses the verified Springhill Pentecostal Church giving form: `https://give.tithe.ly/?formId=b092eb22-6865-11ee-90fc-1260ab546d11`. Verified against Tithe.ly's public organization search (name and address: 1090 Springhill Rd, Wesson, MS 39191), linked location's public forms list, and public form details. Preserve this direct form URL as the main giving destination unless the church provides a replacement. The secondary My Church portal is for donor account management. Any changes to giving URLs must be checked against the correct church recipient; a live donation was not performed during verification.

## Contact and prayer request forms
`components/ContactModal.tsx` and `components/PrayerModal.tsx` both currently POST to the existing Formspree endpoint. The requests are differentiated by `_type`.
- An on-screen success response confirms the form service accepted the request; **it does not prove email/inbox delivery**. Confirm one clearly labeled test with the church inbox owner.
- The optional confidentiality flag is informational; it does not automatically route requests to a different secure recipient. Inbox access and handling must be managed by the church.
- Do not publish a claim that only a particular prayer team can access private messages unless separate restricted routing is actually configured.

## Design
- Keep the forest-green editorial theme and existing SPC pictures throughout the main church pages.
- Keep BLAST illustration-only; never replace the new BLAST art with church photos.
- Home gallery uses a curated list in `components/PhotoSlider.tsx`, and old photos remain in `public/` for future use.
- The animation CSS respects reduced-motion settings.

## Christmas season styling
- The Christmas look (wreath, star and light snowfall in the home hero, Luke 2:11 band, header and footer greetings) switches on **December 1** and off after **January 1** automatically. The dates live in `lib/season.ts`; nothing has to be removed by hand.
- All of its styles are in `app/spc-christmas.css`, and the artwork is in `components/ChristmasArt.tsx`. The year-round green and gold theme is untouched underneath.
- It announces no service times. Add any confirmed Christmas service to `lib/events.ts` like any other event.

## Domains
`www.spcwesson.com` is the main address. `spcwesson.com`, `spcwesson.org` and `www.spcwesson.org` all redirect to it (set in the Vercel project's Domains settings, not in this code).

## Design system (December 2026 redesign)

- Pages are built from the shared pieces in `components/Heritage.tsx` (`PageHero`, `Section`, `Heading`, `Split`, `ArchPhoto`, `Cards`, `Lines`, `Quote`, `Cta`, `Faq`, `ServiceTimes`). Their styles are the `sh-*` classes in `app/spc-heritage.css`.
- Service times are written once in `ServiceTimes` (and in the footer). Change them there so every page agrees.
- Headings use Fraunces, loaded in `app/layout.tsx`. Colours are the `--sh-*` variables at the top of `spc-heritage.css`.
- The older `spc-*` stylesheets still style the home hero, calendar, forms, photo slider and BLAST pages. Church photos live in `public/photography/2026/`. The link preview image is `public/og-springhill.png`.
- Belief statements in `app/beliefs/page.tsx` are the church's own wording. Do not rewrite them.
