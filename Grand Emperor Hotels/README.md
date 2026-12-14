# Grand Emperor Hotels — Website Prototype

A static, config-driven one-page hotel website prototype for **Grand Emperor Hotels** (Lekki Phase 1, Lagos, Nigeria), built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, and no npm dependencies.

## Files Included

- `index.html` — Semantic page structure, Open Graph meta tags, and `<meta name="robots" content="noindex">`
- `styles.css` — Mobile-first styles with CSS custom properties and `prefers-reduced-motion`-safe scroll reveal
- `config.js` — Single source of truth for business details, brand colors, rooms, amenities, contact info, testimonials, and Web3Forms settings
- `script.js` — Reads `window.SITE_CONFIG` from `config.js`, renders the page, builds WhatsApp & Google Maps links, and handles form validation/submission
- `assets/` — Brand icon (`favicon.svg`) and local SVG room fallback (`room-fallback.svg`)

## How to Rebrand or Edit Content via `config.js`

Open `config.js` and edit any section:
- `colors` (`primary`, `accent`, `background`, `text`)
- `business` (`name`, `address`, `phone`, `whatsappNumber`, `hoursNote`, `roomCountNote`)
- `roomsSection.rooms` (Deluxe Room, Double Room, and sample third tier)
- `amenitiesSection.items` (Wi-Fi, parking, restaurant/breakfast options, air conditioning, housekeeping, front desk)
- `testimonialsSection.items` (replace the 3 placeholder cards with verified guest reviews)

### Items Marked `[Confirm with client]`

Unconfirmed items are explicitly tagged in the UI:
- About 44 rooms
- Free Wi-Fi, free parking, on-site restaurant, breakfast options, 24-hour front desk, air conditioning, housekeeping
- Opening hours & check-in schedule
- Sample third room category (`Standard Room`)
- 3 testimonial placeholder cards (`Sample review, replace with client testimonial`)

*(Unconfirmed amenities like pools, spas, beach access, or awards are intentionally excluded.)*

## How to Add a Web3Forms Key

1. Register a free access key at [web3forms.com](https://web3forms.com) using the hotel's receiving email address.
2. Open `config.js` and locate `enquiryForm.web3formsAccessKey`.
3. Replace `"YOUR_WEB3FORMS_ACCESS_KEY"` with your live key while keeping `formEndpoint` as `"https://api.web3forms.com/submit"`.

Until a real key is added, submitting the form validates inputs and provides a prefilled WhatsApp handoff button.

## Local Preview

Serve the folder locally with Python:

```bash
python3 -m http.server 8095
```

Then open `http://localhost:8095`.

## Deploy to Vercel (Zero Configuration)

1. Push the `Grand Emperor Hotels` folder to GitHub (or run `npx vercel` inside it).
2. Choose **Framework Preset: Other**.
3. Leave **Build Command** empty and set **Output Directory** to `.`.
4. Before going live publicly, remove `<meta name="robots" content="noindex">` from `index.html` (or update `robots` in `config.js`).

