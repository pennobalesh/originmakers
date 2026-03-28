# OriginMakers — Hyperlocal Service Marketplace (Static Demo)

A production-style marketing and product shell for **OriginMakers**, a hyperlocal marketplace that connects customers with verified local skilled workers (plumbers, electricians, cleaners, welders, and more). This repository is a **static front-end** you can open locally or host on any static file host (Vercel, Netlify, S3, etc.).

---

## What’s included

- **Landing page** with hero, location search, categories, **About** (`#about`), trust pillars, how it works, **Work with us** (`#work-with-us`), testimonials, and CTAs.
- **Client-side routes** (hash-based) for dedicated views: About, service SEO pages (plumber / electrician / cleaning), worker registration, search/listings, reviews, contact.
- **Booking modal** — three steps (service + location → pick pro → confirm).
- **Search filters** — skill, area text, minimum rating, max hourly rate (demo data in JS).
- **“Near me”** — uses the browser Geolocation API when permitted, then deep-links into search with a demo area.
- **JSON-LD** — Organization, WebSite (+ SearchAction), LocalBusiness, Service (plumber page), Product aggregate ratings (reviews page).
- **Accessibility** — skip link, `aria-current` on nav where applicable, anchor scroll for `#about` / `#work-with-us` without fighting the router scroll-to-top.

---

## Project structure

```
EmployeeProvider/
├── index.html              # All pages/views, styles via Tailwind CDN, schema markup
├── assets/
│   └── marketplace.js      # Router, search, booking, profile modal, geo stub
└── README.md                 # This file
```

---

## How to run

1. Clone or copy the `EmployeeProvider` folder.
2. Open **`index.html`** in a browser **from the project folder** (so `assets/marketplace.js` loads).  
   - Double-click may work if the browser resolves relative paths from the file location.  
   - Prefer a local server if you hit CORS or path issues, for example:
     - `npx serve .`  
     - Or VS Code “Live Server” on the folder root.

Default hash is **`#/`** (home). The script in `marketplace.js` sets it if missing.

---

## Routing (hash URLs)

| URL fragment        | Behavior |
|---------------------|----------|
| `#/`                | Home |
| `#about`            | Home + scroll to **About** section |
| `#work-with-us`     | Home + scroll to **Work with us** section |
| `#/about`           | Full About page view |
| `#/plumber-near-me` | Plumber SEO article (~900+ words) |
| `#/electrician-near-me` | Electrician landing |
| `#/cleaning-near-me`    | Cleaning landing |
| `#/register-worker` | Worker registration form |
| `#/search`          | Filterable pro listings |
| `#/reviews`         | Reviews + sample schema |
| `#/contact`         | Contact form |

Unknown paths fall back to **home**.

---

## Tech stack (this repo)

| Layer | Choice |
|--------|--------|
| Markup | HTML5 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) (CDN) + small custom CSS (hero gradient, icons) |
| Fonts | DM Sans, Syne, Fraunces (Google Fonts) |
| Icons | Material Symbols Outlined |
| Logic | Vanilla JavaScript (`assets/marketplace.js`) |

**Not in this repo (recommended for production):** Next.js (or similar) for SSR/ISR and clean URLs, Node.js or Spring Boot API, PostgreSQL, auth/payments, real geocoding, and email/SMS.

---

## Configuration you should change before launch

1. **Domain** — Replace `https://originmakers.example/` in `index.html` JSON-LD (`@id`, `url`, `logo`, `sameAs`, etc.) with your real site URL.
2. **Contact** — Update phone, email, and address in the Contact section and footer.
3. **LinkedIn** — Set `sameAs` to your real company profile.
4. **Tailwind CDN** — For production, prefer a **built** Tailwind bundle or framework integration instead of the CDN script.

---

## SEO notes

- Inner “pages” are **one HTML file** with hash routes; crawlers that execute JavaScript can index content, but **path-based URLs** (e.g. `/plumber-near-me`) require a framework or static copies of pages plus server rewrites.
- The plumber view includes a long **H1/H2/H3** article and **Service** schema.
- Internal links connect home, services, search, and registration.

---

## Browser support

Uses modern APIs: `classList`, `fetch` not required, **Geolocation** optional for “Near me”. Test in current Chrome, Firefox, Safari, and Edge.

---

## License

Not specified. Add a `LICENSE` file if you distribute the project.

---

*Generated documentation for the OriginMakers EmployeeProvider static demo.*
