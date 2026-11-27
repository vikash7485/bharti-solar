# Shree Bharati Infratech — Bharati Solar Samastipur

Bilingual (Hindi / English), mobile-first website for **Shree Bharati Infratech**, a rooftop solar installer in Samastipur, Bihar (PM Surya Ghar Muft Bijli Yojana).

**Live:** https://vikash021-lang.github.io/bharti-solar/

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

## Deploy
GitHub Pages serves the `main` branch root. Push to `main` and the site updates in a minute or two.
