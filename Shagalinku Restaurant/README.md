# Shagalinku Restaurant — Website Prototype

A static, config-driven one-page website prototype for **Shagalinku Restaurant** (`559C Kapital Rd, Garki, Abuja 900103`), built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, and no npm dependencies.

## Files Included

- `index.html` — Semantic page layout, Open Graph meta tags, and `<meta name="robots" content="noindex">`
- `styles.css` — Mobile-first responsive styles with CSS custom properties and `prefers-reduced-motion` support
- `config.js` — Single source of truth for business details, brand colors, menu items, why-choose-us highlights, testimonials, and Web3Forms settings
- `script.js` — Reads `window.SITE_CONFIG` from `config.js`, renders the page, filters menu categories (`All`, `Meals`, `Soups`, `Drinks`, `Snacks`), builds WhatsApp & Google Maps links, and handles form submission
- `assets/` — Brand favicon (`favicon.svg`) and local SVG fallback (`dish-fallback.svg`)

## How to Rebrand or Edit Content via `config.js`

Open `config.js` in any text editor and update:
- `colors` (`primary`, `accent`, `background`, `text`)
- `business` (`name`, `address`, `phone`, `whatsappNumber`, `hours`, `carParkNote`)
- `menuSection.items` (dish names, categories, descriptions, photos, `"Ask for prices"` or confirmed prices)
- `whyUsSection.items` (dining highlights)
- `testimonialsSection.items` (replace the 3 placeholder cards with verified guest reviews)

### Items Marked `[Confirm with client]`

All unconfirmed items are clearly tagged in the UI:
- Jollof rice and beans, tuwo, peppersoup, zobo, snacks and pastries
- Take-away availability
- Customer car park
- Fresh daily cooking & family-friendly highlights
- 3 testimonial placeholder cards (`Sample review, replace with client testimonial`)

## How to Add a Web3Forms Key

1. Generate a free access key at [web3forms.com](https://web3forms.com) using the restaurant's receiving email.
2. Open `config.js` and find `orderForm.web3formsAccessKey`.
3. Replace `"YOUR_WEB3FORMS_ACCESS_KEY"` with your live key while keeping `formEndpoint` set to `"https://api.web3forms.com/submit"`.

Until a real key is added, submitting the order/enquiry form validates inputs and provides a prefilled WhatsApp handoff button.

## Local Preview

Serve the folder locally with Python:

```bash
python3 -m http.server 8094
```

Then visit `http://localhost:8094`.

## Deploy to Vercel (Zero Configuration)

1. Push the `Shagalinku Restaurant` folder to GitHub (or run `npx vercel` inside it).
2. Choose **Framework Preset: Other**.
3. Leave **Build Command** blank and set **Output Directory** to `.`.
4. Before going live publicly, remove `<meta name="robots" content="noindex">` from `index.html` (or update `robots` in `config.js`).

