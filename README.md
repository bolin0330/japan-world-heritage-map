![Vue.js](https://img.shields.io/badge/Vue%20js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/firebase-ffca28?style=for-the-badge&logo=firebase&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![D3.js](https://img.shields.io/badge/d3%20js-F9A03C?style=for-the-badge&logo=d3.js&logoColor=white)

# Japan World Heritage Map

An interactive map of all 27 UNESCO World Heritage Sites in Japan (as of 2026), with illustrated markers and a detail page for each site. The map is drawn as SVG by the app itself; it does not use Google Maps or any tile service.

The interface is available in Traditional Chinese and English.

## Features

- **Hand-made SVG map** of Japan's prefectures that you can zoom and pan with a mouse, a trackpad or touch. Okinawa & Amami and Ogasawara are drawn in separate inset maps.
- **Markers for every site**: circles for cultural sites, triangles for natural sites. Each site on the main map has an illustration placed so that illustrations don't overlap, joined to its marker by a leader line. Sites in the inset maps show their illustration on hover.
- **Tooltip** with the site's photo, name, category and location (region and prefecture, always on one line). It stays on screen and moves aside to avoid the page header. On touch screens, the first tap shows the tooltip and a button in it opens the detail view.
- **Detail view** with an overview, a photo and its credit, the inscription year, every region and prefecture the site spans, the selection criteria, the component parts, a link to the UNESCO page, and a small map with the site's prefectures shaded.
- **Language switch** between 中文 and English. The choice is remembered, and `?lang=en` or `?lang=zh` in the URL selects a language.
- **Visual effects**: an animated WebGL sea (with a CSS gradient where WebGL is unavailable), a holographic shine on the hovered illustration, ripples on the active marker, a moving border on the tooltip, a sliding language switch and an intro animation. All motion is turned off when the system asks for reduced motion.
- Works with the keyboard (Tab to move between sites, Enter or Space to open one) as well as the mouse and touch.

## Tech stack

- [Vue 3](https://vuejs.org/) (Composition API, script setup) and TypeScript (strict)
- [Vite](https://vite.dev/), [Pinia](https://pinia.vuejs.org/), [Vue Router](https://router.vuejs.org/), [Vue I18n](https://vue-i18n.intlify.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [d3-geo](https://d3js.org/d3-geo), [d3-zoom](https://d3js.org/d3-zoom) and [topojson-client](https://github.com/topojson/topojson-client). d3 only computes projections, paths and zoom transforms; Vue renders all the DOM.
- [Cloud Firestore](https://firebase.google.com/docs/firestore) for the heritage content
- [Vitest](https://vitest.dev/) for tests

## Getting started

### Requirements

- Node.js 22.18+ or 24.12+
- [pnpm](https://pnpm.io/)
- A Firebase project with Cloud Firestore and Email/Password sign-in enabled

### 1. Install

```sh
pnpm install
```

### 2. Configure Firebase

Copy `.env.example` to `.env.local` and fill it in:

| Variable                      | Where it comes from                                                   | Used by          |
| ----------------------------- | --------------------------------------------------------------------- | ---------------- |
| `VITE_FIREBASE_*`             | Firebase Console → Project settings → General → Your apps → SDK setup | The web app      |
| `SEED_EMAIL`, `SEED_PASSWORD` | A user you create in Firebase Console → Authentication                | `pnpm seed` only |

`.env.local` is ignored by git; never commit it. Variables starting with `VITE_` are bundled into the public site. Firebase web config is meant to be public, but the seed credentials must never get the `VITE_` prefix.

### 3. Set the Firestore security rules

[firestore.rules](firestore.rules) lets anyone read the `heritages` collection and lets only one signed-in user write to it. Replace the UID in the file with the UID of your seed user (shown in Firebase Console → Authentication), then publish the rules, either by pasting them into Firebase Console → Firestore → Rules or with the Firebase CLI:

```sh
pnpm exec firebase deploy --only firestore:rules --project <your-project-id>
```

### 4. Load the heritage data

The content of all 27 sites lives in [scripts/heritage-data.ts](scripts/heritage-data.ts). Upload it to Firestore with:

```sh
pnpm seed                          # add sites that don't exist yet; existing ones are left alone
pnpm seed --fields images,overview # update only these fields on existing sites
pnpm seed --force                  # overwrite every site with the contents of heritage-data.ts
```

Edits made directly in the Firebase Console are kept unless you use `--force` or name those fields in `--fields`.

### 5. Run

```sh
pnpm dev
```

## Tests

```sh
pnpm test:unit --run
```

The tests check that the heritage data is consistent: every photo and illustration file exists and has full credits, and each marker sits in the right prefecture and map. They also cover the rules for the location text. Run them before `pnpm seed` and after changing the data, photos or illustrations.

## Scripts

| Command          | What it does                                          |
| ---------------- | ----------------------------------------------------- |
| `pnpm dev`       | Start the development server                          |
| `pnpm build`     | Type-check and build for production into `dist/`      |
| `pnpm preview`   | Serve the production build locally                    |
| `pnpm test:unit` | Run the tests in watch mode (add `--run` to run once) |
| `pnpm lint`      | Lint with oxlint and ESLint (fixes what it can)       |
| `pnpm format`    | Format `src/` with Prettier                           |
| `pnpm seed`      | Upload heritage data to Firestore (see above)         |

## Deploying

The site builds to static files, so any static hosting service works.

1. Build with `pnpm build`. The output is in `dist/`.
2. Set the six `VITE_FIREBASE_*` variables in the build environment. They are read at build time. Do **not** set `SEED_EMAIL` or `SEED_PASSWORD` there; seeding is done only from your own machine.
3. Serve `dist/` from the site root.

## Project structure

```
public/
  illustrations/   Map illustrations (WebP)
  photos/          Heritage photos (WebP, 1280px and 500px thumbnails)
scripts/
  heritage-data.ts Content for all 27 sites, with sources noted for each value
  seed-firestore.ts
src/
  assets/geo/      Simplified TopoJSON / GeoJSON of Japan
  __tests__/       Data checks for scripts/heritage-data.ts
  components/      JapanMap, HeritageMarker, HeritageIllustration, HeritageTooltip,
                   HeritageDetailModal, LocatorMap, LanguageSwitcher, MapLegend, SeaBackground
  composables/     useProjection (all lat/lng → SVG conversion), useMapZoom,
                   useIllustrationLayout, useHeritageLocation, useHeritages, useShaderCanvas, …
  firebase/        Firebase initialisation
  locales/         UI text (zh.json, en.json)
  router/          Vue Router setup
  stores/          Pinia stores (selected / hovered site, language)
  types/           Heritage data types
  views/           HomeView (page header and map)
```

Site content (names, descriptions, photo credits and the paths of photos and illustrations) comes only from Firestore. The front end contains only UI text; the image files themselves are served from `public/`.

## Data and credits

### Heritage information

Inscription years, criteria and component parts are checked against UNESCO's [World Heritage List for Japan](https://whc.unesco.org/en/statesparties/jp) and Japanese official sources such as the Agency for Cultural Affairs (文化庁). The source of every value, including coordinates, is noted in a comment next to it in [scripts/heritage-data.ts](scripts/heritage-data.ts). Each site's `unescoUrl` points to its UNESCO page. The summaries and overviews are written for this project.

### Photos

All photos come from [Wikimedia Commons](https://commons.wikimedia.org/). They were resized and converted to WebP for this site, which counts as a modification. Each photo keeps its original license: CC BY, CC BY-SA or CC0, plus one aerial photo from 国土地理院 (Geospatial Information Authority of Japan) under its terms of use, which require a credit. The author, license and Commons source page of every photo are recorded in `scripts/heritage-data.ts` and shown under the photo in the app. Photos under CC BY-SA remain under the same license after modification.

### Illustrations

The map illustrations in `public/illustrations/` were generated with Google Gemini (Nano Banana) and resized to WebP. They are dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/): you may copy, modify and use them for any purpose, without asking and without giving credit.

### Map data

`src/assets/geo/japan-prefectures.json` is the 0.1% simplified prefecture TopoJSON from [smartnews-smri/japan-topography](https://github.com/smartnews-smri/japan-topography) (`data/municipality/topojson/s0001/prefectures.json`), unmodified.

`src/assets/geo/ogasawara-islands.json` is a GeoJSON extract (Chichijima and Hahajima groups only, coordinates rounded to 4 decimals) of the 1% simplified version from the same repository (`data/municipality/topojson/s0010/prefectures.json`).

`src/assets/geo/okinoshima.json` is the outline of Okinoshima (way 130967183, simplified with Douglas–Peucker at about 4 m tolerance), taken from [OpenStreetMap](https://www.openstreetmap.org/way/130967183). © OpenStreetMap contributors, available under the [Open Database License](https://www.openstreetmap.org/copyright). The way was originally traced from Bing imagery.

Original data: 国土交通省 国土数値情報（行政区域データ） https://nlftp.mlit.go.jp/ksj/

## License

The source code is released under the [MIT License](LICENSE.txt).

The MIT License does not cover:

- the photos in `public/photos/`, which each keep their own license (see [Photos](#photos));
- the illustrations in `public/illustrations/`, which are under CC0 1.0 (see [Illustrations](#illustrations));
- the map data in `src/assets/geo/` (see [Map data](#map-data)).
