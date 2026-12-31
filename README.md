# Doctor — Sadra Hand & Shoulder Clinic

A static, multi-page clinic website built with semantic HTML, modular CSS and vanilla JavaScript. No bundler or runtime framework is required.

## Pages

- `index.html` — homepage
- `about.html` — clinic information and timeline
- `contact.html` — contact details, opening hours and map
- `doctor1.html`–`doctor4.html` — doctor profiles
- `faq.html` — frequently asked questions
- `gallery.html` — image gallery

## Project structure

```text
.
├── .github/workflows/validate-site.yml
├── css/
│   ├── base/              # reset, design tokens and typography
│   ├── components/        # header, footer, buttons, surfaces and shared UI
│   ├── pages/             # page-specific styles
│   ├── shared.css         # minimal structural styles used by internal pages
│   └── pages/home-layout.css # homepage layout and legacy section styles
├── image/                 # image assets
├── js/
│   ├── components/        # shared interactive components
│   ├── core/              # shared site behavior
│   ├── data/              # shared translation content
│   └── pages/             # page-specific behavior
├── scripts/
│   └── validate-site.mjs  # dependency-free static validation
├── index.html
├── about.html
├── contact.html
├── doctor1.html
├── doctor2.html
├── doctor3.html
├── doctor4.html
├── faq.html
├── gallery.html
└── package.json
```

## Runtime conventions

- Every page loads `css/base/variables.css` before the other stylesheets.
- Internal pages load `css/shared.css`; the homepage loads `css/pages/home-layout.css` instead. Homepage-only layout rules are no longer downloaded by the eight internal pages.
- Shared translations are defined in `js/data/translations.js`; `js/core/site.js` owns language selection, persistence, document direction and the `clinic:languagechange` event.
- `js/components/header-interactions.js` owns shared navigation and language-control interactions.
- Page-specific behavior is loaded only where needed: `home.js`, `faq.js`, `gallery.js` and `info.js`.
- Scripts are classic scripts loaded near the end of each document. Keep data and shared runtime scripts before page modules that depend on them.
- Keep the existing CSS cascade in mind. Do not merge or delete selectors based only on similar names; compare media-query scope, specificity, source order and page usage first.

## Local validation

Requires Node.js 22 or newer. From the repository root:

```bash
npm install
npm run check
npm run test:e2e
```

The dependency-free validator checks the nine pages, metadata, landmarks, duplicate IDs, local asset references, image formats and dimensions, shared header/footer consistency, translation key parity, script/style ownership, CSS custom properties and JavaScript syntax. Playwright then runs real Chromium, Firefox and WebKit checks for page loading, JavaScript errors, mobile navigation scrolling, keyboard dismissal, language accessibility labels, FAQ accordion behavior and gallery controls.

GitHub Actions runs the static checks and Chromium browser suite on pushes to `main` and on pull requests.

## Validation limits

A passing static check does not prove that the visual layout, responsive behavior, accessibility tree, external booking links, forms, or browser interactions work correctly. Before a release, verify all pages in a real browser at mobile and desktop widths and run performance and accessibility audits against the deployed site.
