# Kach Kleo Event Centre — Website Prototype

A static, config-driven one-page website prototype for **Kach Kleo Event Centre** (Gwarinpa, Abuja, Nigeria), built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, and no npm dependencies.

## Files Included

- `index.html` — Semantic page structure, SEO/Open Graph meta tags, and `<meta name="robots" content="noindex">`
- `styles.css` — Mobile-first responsive styles using CSS custom properties and reduced-motion-safe scroll animations
- `config.js` — Single source of truth for all client content, brand colors, spaces, event types, gallery, testimonials, and Web3Forms settings
- `script.js` — Reads `window.SITE_CONFIG` from `config.js`, renders the page, builds WhatsApp & Google Maps links, and handles form validation/submission
- `assets/` — Brand icon (`favicon.svg`) and local SVG fallback (`event-fallback.svg`)

## How to Rebrand or Edit Content via `config.js`

Open `config.js` in any text editor and update:
- `colors` (`primary`, `accent`, `background`, `text`)
- `business` (`name`, `address`, `phone`, `whatsappNumber`, `hours`, `parkingNote`)
- `spacesSection.spaces` (Main Hall, Reception Setup, Corporate Meeting Space, Lodging Rooms)
- `eventTypesSection.items` (Weddings, Corporate Events, Birthdays, Conferences)
- `gallerySection.images` (replace Unsplash sample images with venue photos)
- `testimonialsSection.items` (replace the 3 placeholder cards with verified reviews)

### Items Marked `[Confirm with client]`

The UI flags unconfirmed details with `[Confirm with client]` tags:
- Hall capacity of about 300 guests
- On-site lodging rooms
- On-site parking
- Nature of event packages
- 3 testimonial placeholder slots (`Sample review, replace with client testimonial`)

## How to Add a Web3Forms Key

1. Create a free access key at [web3forms.com](https://web3forms.com) using the venue's receiving email address.
2. Open `config.js` and find `enquiryForm.web3formsAccessKey`.
3. Replace `"YOUR_WEB3FORMS_ACCESS_KEY"` with your actual key.
4. Keep `formEndpoint` set to `"https://api.web3forms.com/submit"`.

Until a real key is added, submitting the enquiry form validates inputs and provides a prefilled WhatsApp handoff button so the prototype works cleanly in demos.

## Local Preview

Serve the folder locally with Python:

```bash
python3 -m http.server 8092
```

Then visit `http://localhost:8092`.

## Deploy to Vercel (Zero Configuration)

1. Push the `Kach Kleo Event Center` folder to GitHub (or use the Vercel CLI `npx vercel`).
2. In Vercel, choose **Framework Preset: Other**.
3. Leave **Build Command** blank and set **Output Directory** to `.` (root).
4. Before going live publicly, remove `<meta name="robots" content="noindex">` from `index.html` (or set `robots` in `config.js` to `"index, follow"`).

