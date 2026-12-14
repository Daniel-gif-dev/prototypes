# House X — Website Prototype

A static, config-driven one-page website prototype for **House X** (Plot A25, Faplins Estate, Dakwo / Lokogoma area, Abuja, Nigeria), built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, and no npm dependencies.

## Files Included

- `index.html` — Semantic one-page layout, Open Graph meta tags, and `<meta name="robots" content="noindex">`
- `styles.css` — Mobile-first boutique styling with CSS variables and `prefers-reduced-motion`-aware transitions
- `config.js` — Single source of truth for all client content, brand colors, rooms, restaurant & bar, amenities, policies, testimonials, and Web3Forms settings
- `script.js` — Reads `window.SITE_CONFIG` from `config.js` and renders the page, WhatsApp links, Google Maps URL, and booking enquiry form
- `assets/` — Brand icon (`favicon.svg`) and offline fallback room image (`room-fallback.svg`)

## How to Rebrand or Edit Content via `config.js`

Open `config.js` and edit any field:
- `colors` (`primary`, `accent`, `background`, `text`)
- `business` (`name`, `address`, `phone`, `whatsappNumber`, `hours`, `roomCountNote`)
- `roomsSection.rooms` (Double Room, Executive Room, and sample third room type)
- `restaurantSection` (description, highlights, photo, WhatsApp enquiry message)
- `amenitiesSection.items` (Wi-Fi, parking, air conditioning, front desk, housekeeping, laundry)
- `policiesSection.items` (check-in time, check-out time, bank transfer payment, damage/stain charges)
- `testimonialsSection.items` (replace the 3 placeholder cards with verified guest reviews)

### Items Marked `[Confirm with client]`

The UI flags all unconfirmed details with `[Confirm with client]`:
- 6 air-conditioned rooms
- Restaurant and bar on site
- Free Wi-Fi and free parking
- Housekeeping & laundry service details
- Sample 3rd room type (`Standard Room`)
- Check-in time, check-out time, payment by bank transfer before arrival, and damage/stain policy placeholders
- 3 testimonial placeholder cards (`Sample review, replace with client testimonial`)

## How to Add a Web3Forms Key

1. Register a free access key at [web3forms.com](https://web3forms.com) with the email that should receive booking enquiries.
2. Open `config.js` and locate `enquiryForm.web3formsAccessKey`.
3. Replace `"YOUR_WEB3FORMS_ACCESS_KEY"` with your live key while keeping `formEndpoint` as `"https://api.web3forms.com/submit"`.

Until a live key is provided, submitting the form validates inputs and displays a prefilled WhatsApp handoff button.

## Local Preview

Serve the folder locally with Python:

```bash
python3 -m http.server 8093
```

Then open `http://localhost:8093`.

## Deploy to Vercel (Zero Configuration)

1. Push the `House X` folder to GitHub (or deploy directly via `npx vercel`).
2. Select **Framework Preset: Other**.
3. Leave **Build Command** empty and set **Output Directory** to `.`.
4. Before going live publicly, remove `<meta name="robots" content="noindex">` from `index.html` (or update `robots` in `config.js`).

