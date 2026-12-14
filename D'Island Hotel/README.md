# D'Island Hotel — Website Prototype

A static, config-driven one-page hotel website prototype for **D'Island Hotel** (`Addo Road, Eti-Osa, Ajah, Lekki, Lagos 106104`, Plus Code `FHQJ+94M`), built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, and no npm dependencies.

## Files Included

- `index.html` — Semantic page structure, Open Graph meta tags, and `<meta name="robots" content="noindex">`
- `styles.css` — Mobile-first styles with CSS custom properties and `prefers-reduced-motion` support
- `config.js` — Single source of truth for all client content, brand colors, sample rooms, property highlights, contact info, testimonials, and Web3Forms settings
- `script.js` — Reads `window.SITE_CONFIG` from `config.js`, renders the page, builds WhatsApp & Google Maps links, and handles form validation/submission
- `assets/` — Brand icon (`favicon.svg`) and local SVG fallback (`room-fallback.svg`)

## How to Rebrand or Edit Content via `config.js`

Open `config.js` and edit any field:
- `colors` (`primary`, `accent`, `background`, `text`)
- `business` (`name`, `address`, `plusCode`, `phone`, `whatsappNumber`, `hoursNote`)
- `roomsSection.rooms` (replace sample room tiers, descriptions, and rates once confirmed)
- `amenitiesSection.items` (update bar, club, room, and hours details once confirmed)
- `testimonialsSection.items` (replace the 3 placeholder cards with verified guest reviews)

### Items Marked `[Confirm with client]`

Every unconfirmed detail is tagged in the UI:
- Bar and club details
- Sample room types and details
- Rates / prices (`Contact for rates`)
- Opening hours & check-in schedule
- All amenities (`On-Site Bar`, `On-Site Club`, `Guest Rooms`, `Opening Hours & Check-In`)
- 3 testimonial placeholder cards (`Sample review, replace with client testimonial`)

*(No unlisted amenities, awards, prices, or room counts are mentioned.)*

## How to Add a Web3Forms Key

1. Register a free access key at [web3forms.com](https://web3forms.com) using the hotel's receiving email.
2. Open `config.js` and locate `enquiryForm.web3formsAccessKey`.
3. Replace `"YOUR_WEB3FORMS_ACCESS_KEY"` with your live key while keeping `formEndpoint` as `"https://api.web3forms.com/submit"`.

Until a real key is added, submitting the form validates inputs and provides a prefilled WhatsApp handoff button.

## Local Preview

Serve the folder locally with Python:

```bash
python3 -m http.server 8098
```

Then visit `http://localhost:8098`.

## Deploy to Vercel (Zero Configuration)

1. Push the `D'Island Hotel` folder to GitHub (or run `npx vercel` inside it).
2. Choose **Framework Preset: Other**.
3. Leave **Build Command** empty and set **Output Directory** to `.`.
4. Before going live publicly, remove `<meta name="robots" content="noindex">` from `index.html` (or update `robots` in `config.js`).

