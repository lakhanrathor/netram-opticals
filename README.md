# Netram Opticals — website

Marketing site for **Netram Opticals, BBD, Lucknow**. React + Vite + Tailwind CSS v4, Lucide icons, Framer Motion.
A single page with these sections: Home, Shop by Category, Featured Collection (filters and a product details dialog), Why Netram, Brands, About, Visit (map, directions, call and WhatsApp) and the footer.
There is no backend: all content lives in two files.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # self-check: WhatsApp/phone link builders, product data, image files
npm run build      # production build -> dist/
npm run preview    # serve dist/ locally
```

Requires Node 18+.

## Where to edit

| What | File |
| --- | --- |
| Name, address, WhatsApp, phone, email, timings, socials, brands, About copy, site URL | `src/config/business.js` |
| Products and categories | `src/data/catalog.js` |
| "Why Netram" points | `strengths` in `src/components/Sections.jsx` |
| Colours, fonts | `@theme` in `src/index.css` |
| Page title, meta description, Open Graph | `index.html` |
| Images | `public/images/` (WebP, about 1000–1200 px wide) |

### How unverified details behave

Any detail left as `null` or empty in `business.js` counts as unverified.

- **`reviewMode: true`** (current setting): missing details show as dashed "to be confirmed" tags. WhatsApp and Call buttons show as disabled. Demo products carry a "Sample" label.
- **`reviewMode: false`**: unverified details, empty sections (for example Brands) and actions without a number are hidden. The site never shows a dead button.

WhatsApp links are generated as `https://wa.me/<number>?text=…`. A product enquiry sends:
"Hello Netram Opticals, I am interested in <Product Name>. Please share more details."

Local-business structured data (schema.org `Optician`) is built in `src/main.jsx` from the config. It includes only fields that are filled in.

## Go-live checklist (confirm with the owner)

- [ ] `whatsappNumber`, in digits with country code (e.g. `919XXXXXXXXX`)
- [ ] `phone`
- [ ] Exact address (`address.line1`, `postalCode`)
- [ ] Shop's own Google Maps link as `mapsUrl`, and a check that the embedded map pin is correct
- [ ] Store timings (`hours`)
- [ ] Instagram and other social links, email (optional)
- [ ] Brands actually stocked, with logos the owner is allowed to use (`brands`)
- [ ] About copy in the owner's words
- [ ] Each "Why Netram" point is accurate
- [ ] Demo products in `catalog.js` replaced with real inventory and shop photos (set `demo: false`; add `brand`/`price` only if confirmed)
- [ ] Stock photos in About replaced with photos of the shop
- [ ] `siteUrl` set; add absolute `og:url` / `og:image` URLs in `index.html` for the final domain
- [ ] Set `reviewMode: false`, run `npm run check && npm run build`

## Deploy

`dist/` is a static site. Any static host works:

- **Netlify / Cloudflare Pages:** build command `npm run build`, publish directory `dist`.
- **Vercel:** import the repo; Vite is detected automatically.

No environment variables are needed.

## Image credits

Placeholder imagery is from Unsplash and Pexels, both free to use under their licences. Replace it with the shop's own photos before launch.

- Pexels photo IDs: 30864507 (hero), 29409173 (about), 13904091 (store shelves), 27603695 (eyeglasses), 5752270 (frames), 5843417 (contact lenses), 29395557 (slim metal product) — `https://www.pexels.com/photo/<id>/`
- Unsplash: sunglasses category and all product images (`images.unsplash.com/photo-…`; IDs in git history / `public/images` names map to the demo products)
