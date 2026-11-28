# Shree Bharati Infratech — Bharati Solar Samastipur

Bilingual (Hindi / English), mobile-first website for **Shree Bharati Infratech**, a rooftop solar installer in Samastipur, Bihar (PM Surya Ghar Muft Bijli Yojana).

**Live:** https://bharti-solar.vercel.app/

## Stack
Plain HTML, CSS and JavaScript — no build step.

```
index.html          all page content (Hindi in .hi, English in .en elements)
assets/css/style.css
assets/js/main.js   language toggle, menu, subsidy calculator, WhatsApp form
assets/img/         web-optimised photos (JPG + WebP) and favicon
```

## Editing
- **Text:** every line exists twice in `index.html` — `<span class="hi">…</span>` and `<span class="en">…</span>`. Edit both.
- **Prices / subsidy:** the price table is in `index.html`; the calculator figures are in the `PLANS` object in `assets/js/main.js`. Keep them in sync.
- **Phone / WhatsApp:** search for `8294466135` and `7323012029`.

## Photos
- `assets/img/*.jpg|webp` — founder and office photos from the client's own Facebook profile.
- `assets/img/solar/` — free photos from [Unsplash](https://unsplash.com/license) (no attribution required, credited here anyway):
  Soren H (hero), yue chan (rooftop-flat), Sergio Martins (battery), Sungrow EMEA (panels-sky),
  Zoshua Colah (school-roof, Navi Mumbai), Siwawut Phoophinyo (installer), Sikwe Scarter (engineer),
  MICHAEL WILSON (panels-grid), Markus Spiske (panels-dark, drill), American Public Power Association (field),
  Raze Solar (team-roof), Markus Winkler (house-roof).
  Replace them with photos of the client's own installations as soon as those exist.

## Deploy
Hosted on Vercel (project `bharti-solar`, connected to this GitHub repo). Every push to `main` redeploys https://bharti-solar.vercel.app automatically.
