# Analytics setup — NeuroSleep Technology

**Current status (verified 2026-12-06): the site has no analytics.** No
page sends usage data anywhere. `analytics.js` is loaded by every public
page (see below), but it deliberately does nothing until the owner enables
one of the options below. The placeholder Measurement ID `G-XXXXXXXXXX` is
not a real ID and must never be treated as one — do not invent or guess
an ID.

## Option A — Google Analytics 4 (recommended if you want detail)

You need a Google account (the owner already has one). Steps:

1. Go to <https://analytics.google.com> and sign in.
2. **Admin → Create → Property.** Name it e.g. "NeuroSleep".
   Set the reporting time zone and currency, then create it.
3. **Data Streams → Add stream → Web.** Enter the site URL
   `https://yiang1905.github.io/NeuroSleep-Site-with-Film/` and a stream
   name (e.g. "NeuroSleep website"). Create the stream.
4. Copy the **Measurement ID** shown on the stream page. It looks like
   `G-` followed by 10 letters/digits (for example `G-1A2B3C4D5E`).
5. Open `analytics.js` and replace `G-XXXXXXXXXX` on the
   `GA_MEASUREMENT_ID` line with that real ID. Nothing else changes.
6. Commit and deploy (push) the change, then open the live site and check
   **Reports → Realtime** in GA4 — your own visit should appear within a
   minute or two.
7. Optional: `anonymize_ip: true` is already set in the code; leave Google
   Signals off unless cross-device reports are needed.

What GA4 collects: page views, session length, approximate location
(city/country), device/browser, and referral source. It sets Google cookies.
If the site is sold, the buyer must be told the GA4 property is a separate
Google account asset — it does **not** transfer with the code unless the
owner transfers the property in GA4 Admin.

## Option B — GoatCounter (free, no cookies, simplest)

1. Go to <https://www.goatcounter.com> and sign up (free for non-commercial
   use; the paid plan is only needed above 100k pageviews/month).
2. Create a site and note its address, e.g. `neurosleep.goatcounter.com`.
3. Open `analytics.js` and set `GOATCOUNTER_SITE` to that address
   (leave `GA_MEASUREMENT_ID` as the placeholder).
4. Commit and deploy, then check the GoatCounter dashboard for visits.

GoatCounter collects only page views and referrers — no cookies, no personal
data, no cross-site tracking — so no cookie banner is needed for it.

## What is covered

Every public page loads `analytics.js` just before `</body>`:
`index.html`, `concept.html`, `applications.html`, `assets.html`,
`partnership.html`, and `adaptive-engine-demo/index.html`.
The two standalone buyer briefs in `Documents/` are not tracked (they are
documents, not site pages).

## If analytics is enabled later

This site has no privacy page. If GA4 is enabled, add a short privacy note
(for example on `partnership.html`) naming Google Analytics and what it
collects before the site is transferred to a buyer.
