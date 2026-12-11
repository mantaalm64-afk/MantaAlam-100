# MantaAlam booking app

Direct bookings from mantaalam.com go to a small team app (installable on the phone) with a push
alert per booking. WhatsApp stays for questions.

- `worker/src/worker.js` server (Cloudflare Worker + D1 database bound as `DB`)
- `team/` team app (Arabic): bookings by date, confirm + WhatsApp message in the guest's language,
  cancel, snorkel seats out of 15, pickup list per hotel, team logins, Web Push alerts
- `site/booking-direct.js` hooks into the site's existing booking form (`#bkForm`), adds a WhatsApp
  number field and sends the request to the app. If it can't, the old WhatsApp button takes over.
- `dist/worker.js` the one file to paste into Cloudflare (`node build.mjs` rebuilds it)
- `SETUP-AR.md` setup steps

Not live: nothing on the site loads this yet. Going live = on the 9 homepages, add
`<script src="booking-direct.js" data-api="https://WORKER/api/book" defer></script>` after the form,
and add the worker origin to `connect-src` in the page's Content-Security-Policy.
