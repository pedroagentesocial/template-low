# Realtor Landing — Low-tier Template

One-page bilingual (EN/ES) landing for US-based real estate agents.
**Zero build step. Zero dependencies. Zero Node.** Just HTML, CSS, and vanilla JS.

---

## What's inside

- `index.html` — root redirect to `/en/`
- `en/index.html` · `es/index.html` — the bilingual one-pagers
- `privacy.html` · `terms.html` — legal pages
- `css/tokens.css` — **the one file you edit to rebrand**
- `css/main.css` — all styles, organized with `@layer`
- `js/main.js` — menu toggle, smooth scroll, footer year
- `js/form.js` — Web3Forms contact form submission
- `images/` — branding, agent, properties, testimonials
- `robots.txt` · `sitemap.xml`

**Stack:** semantic HTML5, modern CSS (custom properties, `@layer`, grid, `clamp()`), vanilla ES modules, SVG inline icons. No frameworks. No preprocessors. No bundlers.

---

## Preview locally

Just open `index.html` in a browser — it works offline. For better fidelity (module scripts, fonts), use a tiny static server:

**VS Code:** install the "Live Server" extension, right-click `en/index.html` → Open with Live Server.

**Python one-liner:**
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

---

## Customize in 4 steps

### 1. Brand colors, typography, spacing → `css/tokens.css`
Change `--color-primary`, `--color-accent`, fonts, radius, shadows — everything else cascades automatically.

### 2. Content → `en/index.html` & `es/index.html`
Every editable block is wrapped in a banner comment like:

```html
<!-- ╔════════════════════════════════════════╗ -->
<!-- ║  AGENT INFO — EDIT HERE                ║ -->
<!-- ╚════════════════════════════════════════╝ -->
```

Fields to replace:
- Agent name, title, phone, email, address, WhatsApp
- Hero headline and subhead
- Bio paragraphs and credentials
- 6 property cards (image, badge, price, address, beds/baths/sqft)
- 3 testimonials (stars, quote, avatar, name, location)
- Areas served
- **License number** (`DRE #...`) in about + footer compliance
- **Brokerage name + address** in footer compliance
- JSON-LD block in `<head>` for SEO

> ⚠️ **REALTOR® badge/logo** — the NAR trademark is only allowed for active NAR members. If the agent is NOT a member, remove both the `about__badge` and the REALTOR® SVG in the footer `compliance__logo-group`. Both are marked with an inline `NOTE:` comment.

### 3. Images → `/images/`
Drop replacements at the same paths. Keep filenames and `width`/`height` attributes for zero CLS.

Default placeholders pull from `picsum.photos` and `i.pravatar.cc` so it looks alive out of the box — swap for real photos before shipping.

Structure:
- `branding/logo.svg` — header + footer logo
- `branding/favicon.svg` — browser tab icon
- `branding/og-image.jpg` — 1200×630 social share (create it — not included)
- `agent/agent.jpg` — about section portrait
- `properties/property-01.jpg` → `-06.jpg` — featured listings
- `testimonials/person-01.jpg` → `-03.jpg` — client avatars

### 4. Contact form → Web3Forms
1. Get a free access key at https://web3forms.com.
2. Open both `en/index.html` and `es/index.html`.
3. Replace `YOUR_WEB3FORMS_KEY` in the `data-web3forms-key="..."` attribute of each `<form data-contact-form>`.

No backend. No SMTP. Submissions arrive in the email you register with Web3Forms.

---

## Deploy

### Netlify (drag-and-drop)
1. Go to https://app.netlify.com/drop.
2. Drag the whole template folder in.
3. Done. Free HTTPS + custom domain + global CDN.

### Cloudflare Pages
1. https://dash.cloudflare.com → Pages → Upload assets.
2. Drop the folder.
3. Attach a domain.

### GitHub Pages
Push the folder to a repo, Settings → Pages → deploy from branch → `main` · `/`.

### Traditional cPanel / FTP
Upload everything into `public_html/` (or your web root). No build required.

---

## SEO & compliance

The template ships with:
- JSON-LD `RealEstateAgent` schema in each language
- Schema.org `Residence` microdata on every property card
- Open Graph + Twitter cards
- `hreflang` cross-linking between EN/ES + `x-default`
- Canonical URLs (update `https://example.com/` to your real domain)
- `sitemap.xml` with both language versions
- `robots.txt` allowing full crawl
- **Fair Housing disclaimer** in both languages in the footer
- **Equal Housing Opportunity** SVG logo
- **License number** + **brokerage affiliation** visible in about + footer

**Before shipping:** search-and-replace `https://example.com` with your production domain in:
- `en/index.html` (canonical, OG, hreflang, JSON-LD)
- `es/index.html` (canonical, OG, hreflang, JSON-LD)
- `sitemap.xml`
- `robots.txt`

---

## Performance target

- Lighthouse 100/100/100/100 desktop and mobile
- LCP < 1.2s, CLS < 0.05, INP < 100ms
- Hero image preloaded with `fetchpriority="high"`
- All images have explicit `width`/`height` (no layout shift)
- Fonts loaded with `display=swap` and deferred stylesheet pattern
- No render-blocking JS (module loaded at end of body)
- `prefers-reduced-motion` respected

For best results on production, replace the picsum placeholders with properly sized WebP images (≤ 150 KB each) wrapped in `<picture>` with a JPG fallback.

---

## License

Template © 2026. Resell as part of your services. Do not redistribute as a standalone product.
