# Artist Portfolio

A front-end portfolio web application for an artist, designer or photographer.
Visitors can browse the artist's works, filter and sort them, view a gallery,
read about the artist, add works to a cart, book an appointment, and find
contact information with a map.

## Features

- Semantic HTML5 pages: home, gallery, contacts, cart and booking
- Featured image slider and dropdown submenu on the top menu
- Breadcrumb navigation
- "About the artist" section loaded from JSON
- Works list loaded from JSON via `fetch`, with search, medium filter, sorting and client pagination (10 per page)
- Buy button on each work, with a cart saved in `localStorage` and a checkout confirmation
- Appointment booking page with free time slots grouped by date, form validation and saved bookings
- Gallery with 300 x 300 px tiles and a "fill" / "whole image" option for images of different sizes
- Contacts page with an embedded map
- Error handling with a shared helper
- Responsive layout without horizontal scrolling

## Technologies

- HTML5 (semantic tags)
- Sass (variables, mixins, `@extend`), BEM naming, Flexbox and Grid
- Vanilla JavaScript (ES modules, `async`/`await`, DOM events, `localStorage`)
- ESLint, Stylelint, Vitest

### Why `sass` and not `node-sass`

The original course template mentions `node-sass`. This project uses `sass`
(Dart Sass), the maintained replacement. `node-sass` is deprecated and often
fails to install on current versions of Node.js, which would stop `npm install`.
Both produce the same CSS from the same SCSS files.

## Project structure

```
src/
├── index.html        Home page with artist information and works list
├── gallery.html      Gallery page
├── contacts.html     Contacts page with map
├── cart.html         Shopping cart and checkout confirmation
├── booking.html      Appointment booking form and free time slots
├── data/             JSON data: artworks, artist, slots
├── js/               JavaScript modules (pure logic and page code)
├── styles/           SCSS source files
├── dist/             Compiled CSS (generated, do not edit)
tests/unit/           Unit tests
```

## Getting started

Requirements: Node.js 22.12 or newer and npm.

```
npm install
npm run compile
```

Open `src/index.html` through a local server (for example, the built-in server in
JetBrains Rider or the Live Server extension in VS Code). Opening the file directly
with `file://` will not load the JSON data.

## Scripts

| Command | Description |
| --- | --- |
| `npm run compile` | Compiles SCSS to `src/dist/style.css`, `mobile.css` and the minified `style.min.css` |
| `npm run lint` | Checks JavaScript (ESLint) and SCSS (Stylelint) |
| `npx vitest run` | Runs the unit tests |

Run `npm run compile` after every change to a `.scss` file, so the CSS in `src/dist` stays up to date.
