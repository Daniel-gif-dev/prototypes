# Paint House Hotel Classic — Website Prototype

A static, config-driven one-page hotel website prototype built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, and no npm dependencies.

## Project Structure

- `index.html` — Semantic page layout and section containers
- `styles.css` — Mobile-first responsive stylesheet with CSS variables
- `config.js` — **Single source of truth** for business info, colors, rooms, amenities, steps, testimonials, and form endpoint
- `script.js` — Reads `window.SITE_CONFIG` from `config.js` and renders all sections + interactive WhatsApp & booking form behavior
- `assets/` — Brand favicon (`favicon.svg`) and offline room image fallback (`room-fallback.svg`)

## Rebranding & Editing Content

Edit `config.js` to update:
- `colors` (`primary`, `accent`, `background`, `text`)
- `business` (name, address, phone, WhatsApp number, opening hours, room count note)
- `roomsSection.rooms` (room names, descriptions, rates, images)
- `amenitiesSection.items` (amenity labels, descriptions, `[Confirm with client]` flags)
- `testimonialsSection.items` (replace placeholder cards with verified guest testimonials)
- `bookingForm.formEndpoint` (set a Formspree/Netlify/custom endpoint URL, or leave blank for WhatsApp handoff)

## Items Marked `[Confirm with client]`

The following unconfirmed details are tagged in the UI so they can be verified before going live:
- About 60 rooms
- Free breakfast
- Free parking
- Free Wi-Fi
- Air conditioning & property security amenities
- 3 testimonial placeholder cards (`Sample review, replace with client testimonial`)

## Prototype Notes

- `<meta name="robots" content="noindex">` is included in `index.html` so search engines do not index the prototype. Remove this tag before launching production.
- Page title is set to `Paint House Hotel Classic | Website Prototype`.

## Local Preview

Serve the folder with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deployment (Vercel / Netlify)

This project requires zero build configuration:
- **Vercel:** Import or drag-and-drop this folder (`Framework Preset: Other`, Build Command: empty, Output Directory: `.`).
- **Netlify:** Drag-and-drop this folder into Netlify Drop or connect your repo with Publish Directory `.`.

