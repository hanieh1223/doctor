# Doctor — Hand & Shoulder Clinic

A lightweight multi-page site built with semantic HTML, CSS and vanilla JavaScript.

## Project structure

```text
doctor/
├── index.html
├── about.html
├── contact.html
├── faq.html
├── gallery.html
├── doctor1.html
├── doctor2.html
├── doctor3.html
├── doctor4.html
├── css/
│   ├── base/
│   │   └── variables.css
│   ├── pages/
│   │   ├── doctor.css
│   │   ├── faq.css
│   │   ├── gallery.css
│   │   └── info.css
│   ├── site.css
│   └── theme.css
├── js/
│   ├── components/
│   │   └── header.js
│   ├── core/
│   │   └── site.js
│   └── pages/
│       ├── faq.js
│       ├── gallery.js
│       └── info.js
├── image/
└── README.md
```

## Loading conventions

- Every page loads `css/base/variables.css` before the other stylesheets.
- `css/site.css` contains the existing shared site and home-page styling. It is intentionally kept intact during the first migration to avoid changing the cascade.
- Page-specific styles are loaded only by the pages that use them.
- JavaScript files are grouped by responsibility. Existing scripts remain classic scripts; this migration does not introduce a bundler or change runtime semantics.
- Do not remove or merge CSS selectors based on text similarity alone. Check cascade order and page usage first.

## Current migration notes

The CSS and JavaScript files have been moved into their first-level responsibility folders and HTML references updated. The next refactoring pass should split `css/site.css` into base, layout and reusable component styles only after visual regression checks are available.

## Validation

Syntax checks for the migrated JavaScript files and static checks of stylesheet/script references should be run after each structural change. Browser checks at desktop and mobile widths are still required before treating the migration as visually verified.

## Static validation

This is a dependency-free static site. With Node.js installed, run the checks from the repository root:

```bash
npm run check
```

The validator checks the nine HTML pages, required page metadata and main landmarks, duplicate IDs, local HTML/CSS asset references, CSS custom-property references, CSS brace balance, and JavaScript syntax. It does not replace browser-based visual, responsive, accessibility, or interaction testing.
