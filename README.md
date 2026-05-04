# Film Collection

A curated movie catalog application built with **Angular 21**, demonstrating core Angular concepts: components, routing, directives, pipes, and signals.

## Features

- Browse 12 classic films with posters, ratings, and descriptions
- Real-time search filtering by title
- Add / remove films from favorites
- Film detail page with full information
- Custom **autofocus** directive — search input is focused on page load
- Custom **duration** pipe — converts minutes to `1h 30min` format
- Signal-based reactivity — no RxJS used
- Responsive dark cinema theme

## Tech Stack

| Tool | Version |
|---|---|
| Angular | 21 |
| TypeScript | strict mode |
| Node.js | 22.12.0+ |
| Styling | SCSS (no UI library) |

## Project Structure

```
src/app/
├── components/       # Shared UI: header, footer, breadcrumbs, film-card
├── pages/            # Route pages: home, film-details, about, not-found
├── services/         # film.service, breadcrumb.service
├── directives/       # autofocus.directive
├── pipes/            # duration.pipe
├── models/           # Film, Breadcrumb interfaces
└── data/             # Mock film data (12 films)
```

## Getting Started

### Requirements

Node.js **22.12.0** or newer is required (Angular 21 does not support older versions).

If you use [nvm-windows](https://github.com/coreybutler/nvm-windows):

```bash
nvm install 22.12.0
nvm use 22.12.0   # requires admin terminal on Windows
```

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

### Build for production

```bash
npm run build
```

## Angular Concepts Demonstrated

| Concept | Where |
|---|---|
| Standalone components | All components |
| Signal (`signal()`) | `FilmService`, `Home` |
| Computed (`computed()`) | `FilmService.favorites`, `Home.filteredFilms` |
| `input()` / `output()` | `FilmCard` |
| `@for` / `@if` | `home.html`, `breadcrumbs.html` |
| Routing + `routerLink` | `app.routes.ts`, templates |
| URL parameters | `film-details.ts` |
| Custom directive | `AutofocusDirective` |
| Custom pipe | `DurationPipe` |
| Global service | `FilmService`, `BreadcrumbService` |

## Author

**Vitalina Oleksiienko** — [GitHub](https://github.com/Vitalina-Oleksiienko)
