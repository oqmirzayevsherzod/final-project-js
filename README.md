# Artist Portfolio

A front-end portfolio web application for an artist, designer or photographer.
Visitors can browse the artist's works, filter and sort them, view a gallery,
and find contact information with a map.

## Features

- Semantic HTML5 pages: home, gallery and contacts
- Featured image slider and dropdown submenu on the top menu
- Breadcrumb navigation
- Works list loaded from JSON via `fetch`, with search, medium filter, sorting and client pagination (10 per page)
- Gallery with 300 x 300 px tiles and a "fill" / "whole image" option for images of different sizes
- Contacts page with an embedded map
- Error handling with a shared helper
- Responsive layout without horizontal scrolling

## Technologies

- HTML5 (semantic tags)
- Sass (variables, mixins, `@extend`), BEM naming, Flexbox and Grid
- Vanilla JavaScript (ES modules, `async`/`await`, DOM events)
- ESLint, Stylelint, Vitest

## Project structure

```
src/
├── index.html        Home page with works list
├── gallery.html      Gallery page
├── contacts.html     Contacts page with map
├── data/             JSON data (artworks)
├── js/               JavaScript modules
├── styles/           SCSS source files
└── dist/             Compiled CSS (generated, do not edit)
tests/unit/           Unit tests
```

## Getting started

Requirements: Node.js (LTS) and npm.

```bash
npm install
npm run compile
```

Open `src/index.html` through a local server (for example, the built-in server in JetBrains Rider or the Live Server extension in VS Code). Opening the file directly with `file://` will not load the JSON data.

## Scripts

| Command | Description |
| --- | --- |
| `npm run compile` | Compiles SCSS to `src/dist/style.css`, `mobile.css` and the minified `style.min.css` |
| `npm run lint` | Checks JavaScript (ESLint) and SCSS (Stylelint) |
| `npx vitest run` | Runs the unit tests |