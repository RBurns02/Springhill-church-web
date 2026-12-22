# Springhill Website — updating dates and visitor information

This checklist is for future updates to the live church website.

## Adding a confirmed special event or BLAST date
1. Edit `lib/events.ts`, in the `events` array, adding one event object using an existing event as a template.
2. The `expires` date should have the date of the event, in the form `YYYY-MM-DDT23:59:59Z`. It is used as a **calendar-date marker**, not the exact event time. For example, an event on December 18, 2026 uses `new Date('2026-12-18T23:59:59Z')`.
3. Verify the weekday in `fullDate`, as well as `month`, `day`, `time`, `location`, `description`, `body` and `gcalUrl`. Never publish an unconfirmed date.
4. Save and deploy. The home page's "Next service" line and "Coming up" list, the Events page and the monthly calendar all read from the **same source**. Future event dates are not manually duplicated anywhere else.
5. Only add an `OVERRIDES` date in `lib/schedule.ts` when a special service **replaces** the usual schedule for that day. Do not create a second overlapping event for the same date.

## Service times
- Regular Sundays: 10 AM and 6 PM, except the first Sunday (single 2 PM Friends & Family service).
- Wednesdays: 7:30 PM.
- Monday prayer or other prayer gatherings: **as announced** (often Monday at 7 PM), not an automatic weekly recurrence.
- Verify any permanent schedule change before updating the weekly pattern in `lib/schedule.ts` (`recurringFor`), the wording in `ServiceTimes` (`components/Heritage.tsx`), `app/page.tsx`, `app/new-here/page.tsx`, `components/Footer.tsx`, `components/Nav.tsx`, `app/prayer/page.tsx`, `app/events/page.tsx` and the website's structured metadata in `app/layout.tsx`.

## A week when the schedule is different
The home page works out the next service by itself from the weekly pattern, so a cancelled or moved service has to be told to it.
- Open `lib/schedule.ts` and add the date to `OVERRIDES`. An empty list means the church is not meeting that day: `'2026-12-23': [],`
- To change the time or name for one day, list what is happening instead: `'2026-12-27': [{ title: 'Sunday Service', time: '10:00 AM', type: 'special' }],`
- The calendar, the "Next service" line and the "Coming up" list all follow. Remove nothing afterwards; past dates are ignored.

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
- The home page's "Life at Springhill" photos are the list passed to `PhotoRibbon` in `app/page.tsx`. See "The row of photos on the home page" below.
- The animation CSS respects reduced-motion settings.

## Christmas season styling
- The Christmas look (Christmas headline at the top of the home page, the Luke 2:11 band with light snowfall behind it, header and footer greetings) switches on **December 1** and off after **January 1** automatically. The dates live in `lib/season.ts`; nothing has to be removed by hand.
- All of its styles are in `app/spc-christmas.css`, and the artwork is in `components/ChristmasArt.tsx`. The year-round green and gold theme is untouched underneath.
- It announces no service times. Add any confirmed Christmas service to `lib/events.ts` like any other event.

## Domains
`www.spcwesson.com` is the main address. `spcwesson.com`, `spcwesson.org` and `www.spcwesson.org` all redirect to it (set in the Vercel project's Domains settings, not in this code).

## Design system (December 2026 redesign)

- Pages are built from the shared pieces in `components/Heritage.tsx` (`PageHero`, `Section`, `Heading`, `Split`, `ArchPhoto`, `Cards`, `Lines`, `Quote`, `Cta`, `Faq`, `ServiceTimes`). Their styles are the `sh-*` classes in `app/spc-heritage.css`.
- Service times are written once in `ServiceTimes` (and in the footer). Change them there so every page agrees.
- Headings use Fraunces, loaded in `app/layout.tsx`. Colours are the `--sh-*` variables at the top of `spc-heritage.css`.
- The older `spc-*` stylesheets still style the header, calendar, forms and BLAST pages. Church photos live in `public/photography/2026/`. The link preview image is `public/og-springhill.png`.
- Every page opens on a dark green canvas with the header floating over it, and photos sit in arched "church window" frames. Those styles, and the top and the photo row of the home page, are in `app/spc-stage.css`.

## The photo at the top of the home page
- `components/HomeStage.tsx` shows one still photograph behind the headline. Nothing at the top of the page moves or plays.
- The photo is saved four times in `public/photography/hero/`, in two shapes:
  - wide, for computers: `home-wide-2400.webp` (2400 x 1500) and `home-wide-1600.webp` (1600 x 1000)
  - tall, for phones and upright tablets: `home-tall-1800.webp` (1800 x 1883) and `home-tall-1200.webp` (1200 x 1255)
- To change the photo, replace all four files, keeping the names and sizes, and rewrite the description (`alt`) at the top of `components/HomeStage.tsx` to say what the new photo shows. Save them as WebP at around 100 KB each.
- Choose a photo with the people in the upper two thirds; the headline and buttons sit over the bottom left on computers. On phones the whole tall photo shows above the headline.
- If the faces sit somewhere else in a new photo, change the two `object-position` values for `.sh-stage-photo img` in `app/spc-stage.css`. They decide which part is kept when a screen has to trim the photo.
- Use a photo the people in it are happy to have on the website, and none where a child can be recognised.

## The row of photos on the home page
- "Life at Springhill" is a row of photos that drifts slowly sideways by itself. It does not follow the page as it scrolls. Visitors can drag or swipe it, and pause it with the button underneath.
- The photos and their descriptions are the list passed to `PhotoRibbon` in `app/page.tsx`, with the files in `public/photography/2026/`. Keep an even number of photos, so the arched and square frames keep alternating where the row repeats.
- The speed is the two numbers `SLOWEST` and `FASTEST` at the top of `components/PhotoRibbon.tsx`.
- For people whose device asks for reduced motion, the row stays still and can be swiped by hand.

## Service times and wording
- The "Next service" line and the "Next" marker beside the service times are worked out in the visitor's browser from `lib/schedule.ts`, in church (Central) time.
- Belief statements in `app/beliefs/page.tsx` are the church's own wording. Do not rewrite them.
