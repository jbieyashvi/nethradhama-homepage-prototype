# Nethradhama — homepage prototype

**Live prototype:** https://jbieyashvi.github.io/nethradhama-homepage-prototype/ (GitHub Pages, deployed on every push to `main`; hidden from search engines).

A responsive, front-end-only homepage prototype for Nethradhama Super Speciality Eye Hospital, built from the brand guidelines as a reference for the Figma desktop and mobile designs. **Not a live site: nothing is deployed and the booking form sends nothing.**

## Preview

```bash
npm install
npm run dev        # http://localhost:5173 (this session: http://127.0.0.1:5463)
npm run build      # production build in dist/
npm run preview    # serve the build
```

Stack: Vite 6 with plain HTML, CSS and JS. Poppins and Manrope are self-hosted through `@fontsource`.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | All page sections, an inline SVG icon sprite and semantic markup |
| `src/styles/tokens.css` | Brand design tokens: colours, gradients, type, spacing, radii, shadows |
| `src/styles/main.css` | Base, components, sections and responsive rules (breakpoints 1100 / 920 / 640px) |
| `src/main.js` | Mobile menu, current-section nav, accessible tabs, doctor filter, booking prefill, prototype form validation, sticky mobile CTA |
| `public/brand/` | Official logo PNGs (master and reverse), extracted unaltered from the brand guideline PDF |
| `public/images/` | **Interim** photos, taken from the brand guide's style-reference page |

## Sections

The page runs in this order:

1. Utility bar
2. Header with navigation and the "Book an appointment" button
3. Hero
4. "What brings you in today?" finder, by symptom or by treatment
5. Treatments: one image, six key treatments and a "View all treatments" list
6. Why choose Nethradhama (teal band)
7. Doctors, with a speciality filter
8. About: the hospital's story, a clinical photo and three facts
9. Locations: Bengaluru and the rest of Karnataka
10. Your visit: a step-by-step patient journey and compact FAQs
11. Booking form and contact (deep blue)
12. Footer
13. Sticky call/book bar (mobile only)

## Still to add or verify

All sample content and every sourced-but-unverified detail is listed in **[`mock-data.md`](mock-data.md)**. The short sign-off checklist is **[`content-to-verify.md`](content-to-verify.md)**.

Key points:
- **Photography.** The four `public/images/interim-*.jpg` photos are style references with an unknown licence. Their on-image labels have been removed, so `mock-data.md` is the only place that tracks them.
- **Doctor portraits.** Doctor photos are the official portraits from nethradhama.org/our-doctors (interim copies; high-resolution originals still needed).
- **Timings.** nethradhama.org gives conflicting hours, so the page shows **no hours**. It asks patients to call their centre to confirm timings.
- **No backend.** The form validates in the browser only and sends nothing. The on-page "design prototype" notes were removed at the client's request, so the confirmation message ("Our team will call…") is not true until a real backend is connected.
