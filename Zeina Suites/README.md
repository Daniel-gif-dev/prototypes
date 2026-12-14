# Zeina Suites — Website Prototype

A static, config-driven one-page hotel website prototype for **Zeina Suites** (`1 General Ogomudia Rd, Lekki Phase I, Lekki, Lagos 106104`), built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, and no npm dependencies.

## Files Included

- `index.html` — Semantic page structure, Open Graph meta tags, and `<meta name="robots" content="noindex">`
- `styles.css` — Mobile-first styles with CSS custom properties and `prefers-reduced-motion`-aware transitions
- `config.js` — Single source of truth for all client content, brand colors, rooms, amenities, contact info, testimonials, and Web3Forms settings
- `script.js` — Reads `window.SITE_CONFIG` from `config.js`, renders the page, builds WhatsApp & Google Maps links, and handles booking form validation/submission
- `assets/` — Brand icon (`favicon.svg`) and local SVG room fallback (`room-fallback.svg`)

## How to Rebrand or Edit Content via `config.js`

Open `config.js` and edit any field:
- `colors` (`primary`, `accent`, `background`, `text`)
- `business` (`name`, `address`, `phone`, `whatsappNumber`, `whatsappDisplay`, `whatsappConfirm`, `roomCountNote`)
- `roomsSection.rooms` (Deluxe Room, Executive Room, Classic Room)
- `amenitiesSection.items` (On-site restaurant and bar, gym, 24-hour front desk, dry cleaning and laundry, conference space)
- `testimonialsSection.items` (replace the 3 placeholder cards with verified guest reviews)

### Items Marked `[Confirm with client]`

Unconfirmed items are explicitly flagged in the UI:
- Placeholder WhatsApp number (`+234 800 000 0000` / `2348000000000`)
- Number of rooms
- Every amenity listed (`On-site restaurant and bar`, `Gym`, `24-hour front desk`, `Dry cleaning and laundry`, `Conference space`)
- 3 testimonial placeholder cards (`Sample review, replace with client testimonial`)

*(No unconfirmed amenities, awards, prices, or room counts are invented.)*

## How to Add a Web3Forms Key

1. Register a free access key at [web3forms.com](https://web3forms.com) using the hotel's receiving email.
2. Open `config.js` and locate `enquiryForm.web3formsAccessKey`.
3. Replace `"YOUR_WEB3FORMS_ACCESS_KEY"` with your live key while keeping `formEndpoint` as `"https://api.web3forms.com/submit"`.

Until a real key is added, submitting the form validates inputs and provides a prefilled WhatsApp handoff button.

## Local Preview

Serve the folder locally with Python:

```bash
python3 -m http.server 8097
```

Then open `http://localhost:8097`.

## Deploy to Vercel (Zero Configuration)

1. Push the `Zeina Suites` folder to GitHub (or run `npx vercel` inside it).
2. Choose **Framework Preset: Other**.
3. Leave **Build Command** empty and set **Output Directory** to `.`.
4. Before going live publicly, remove `<meta name="robots" content="noindex">` from `index.html` (or update `robots` in `config.js`).

