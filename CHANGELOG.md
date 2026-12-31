# Changelog

All notable changes to the Sproutsite theme demos will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.4.0] - 2026-12-31

### Added

- A Tech demo at https://demo-tech.sproutsite.dev/ with its own logo and favicons in violet. `npm run build:themes` builds it into `dist/tech/`, `npm run preview:themes` serves it on port 4406, and every demo links to it in the footer and on the About this demo page.

### Changed

- Use Sproutsite 0.8.23.

## [0.3.0] - 2026-12-31

### Added

- A Studio demo at https://demo-studio.sproutsite.dev/ with its own logo and favicons in near black. `npm run build:themes` builds it into `dist/studio/`, `npm run preview:themes` serves it on port 4405, and every demo links to it in the footer and on the About this demo page.

### Changed

- Use Sproutsite 0.8.21.
- The light logo variant on dark surfaces and the favicon in a dark color scheme now reach at least 3:1 contrast against the theme's brand surface and a dark browser tab bar. In the Minimal demo, the symbol in the sage-green footer is clearly visible.

## [0.2.4] - 2026-12-30

### Changed

- Use Sproutsite 0.8.20. The Minimal demo has a sage-green footer like its hero, with the logo variant for dark surfaces.

## [0.2.3] - 2026-12-30

### Changed

- The logo in the header and footer is the Sproutsite symbol in the theme's color, like the favicon, with a lighter tint over the hero and on dark footers. Logo and favicons now live in `public/branding/themes/<theme>/`; `npm run branding:generate` replaces `npm run favicons:generate`.

## [0.2.2] - 2026-12-30

### Changed

- The favicons show only the Sproutsite symbol in the theme's color on a transparent background, like Sproutsite's own icons. In a dark color scheme, the SVG favicon switches to a lighter tint so the symbol stays visible on dark tab bars.

## [0.2.1] - 2026-12-30

### Changed

- Each demo has its own favicon: the monochrome Sproutsite symbol in the theme's primary color on its page background. `npm run favicons:generate` recreates them.

## [0.2.0] - 2026-12-30

### Added

- A fourth demo in the Warm theme at https://demo-warm.sproutsite.dev/, with links in the footer, on the homepage and in the README.

### Changed

- Use Sproutsite 0.8.19.

## [0.1.12] - 2026-12-29

### Changed

- Use Sproutsite 0.8.14.
- The site search leaves out pages with `noindex: true` in their `page.yaml`, as in the Sproutsite 0.8.14 starter.
- `.env.dist` lists the optional `LEGAL_PHONE` and `GOOGLE_MAPS_EMBED_KEY`, and `.gitignore` excludes the private `site.local.yaml` overlays, as in the starter.

## [0.1.11] - 2026-12-28

### Changed

- Use Sproutsite 0.8.12. The footer shows the new “Built with Sproutsite” icon.
- README: the light and dark Sproutsite logo above the badges.

## [0.1.10] - 2026-12-27

### Changed

- Use Sproutsite 0.8.9.

## [0.1.9] - 2026-12-24

### Added

- Home: a “Small team, steady results” section with three figures (`Stats`) and a customer quote (`Testimonial`).
- Services: package prices with a featured plan (`Pricing`) and frequently asked questions (`Accordion`). The backup schedule is a striped table with a caption (`ContentTable`), followed by a note (`Alert`).
- About: the four team members with initials (`TeamMember`) and the company history (`Timeline`).
- Contact: the four steps from first email to inventory (`Steps`).

### Changed

- Use Sproutsite 0.8.8.

### Security

- Override `postcss-selector-parser`, `css-what` and `domutils` with fixed versions, so `npm audit` reports no vulnerabilities.

## [0.1.8] - 2026-12-17

### Changed

- Use Sproutsite 0.8.1. The footer's “Built with Sproutsite” mark shows the new Sproutsite symbol.
- The blog overview shows the full RSS subscribe box below the article list (`blog.subscribe: full`): a short explanation of feed readers, the feed address with a copy button and a link to the feed.

## [0.1.7] - 2026-12-14

### Changed

- The footer groups its links like sproutsite.dev: “Themes” links the three theme demos, “Ferncastle IT” links Services, About and Contact. Below the line remain only the legal notice, the privacy policy and the demo version.

## [0.1.6] - 2026-12-14

### Added

- Legal notice and privacy policy in English (`/legal-notice/`, `/privacy-policy/`) and German (`/de/impressum/`, `/de/datenschutz/`), linked in the footer. They come from the create-sproutsite 0.5.2 starter and show marked example data, because the demo has no operator details; the build warns about it on purpose.
- Breadcrumbs (`breadcrumbs.enabled: true`). The blog articles show “Home › Notes” above their title.
- Every section on the homepage, About, Services and Contact starts with an eyebrow, so the three themes' eyebrow styles are visible on more pages.

### Changed

- Built with Sproutsite 0.7.5; the footer shows this version.
- The theme is chosen with `theme` in `src/content/site.yaml`, and `src/themes/website/theme.ts` extends `siteTheme`, as in websites from create-sproutsite 0.5.1 and later. `build:themes` selects each theme with `SPROUTSITE_THEME` instead of rewriting `theme.ts`.

## [0.1.5] - 2026-12-13

### Changed

- Built with Sproutsite 0.7.2: in Minimal, the primary button in the hero is now light with green text and clearly stands out from the green hero.

## [0.1.4] - 2026-12-13

### Changed

- The two blog articles have their own generated illustrations instead of the starter hero image: a backup drive restoring documents and a sign-in confirmed on a phone. Prompts and provenance are in `docs/images.md`.

## [0.1.3] - 2026-12-13

### Changed

- The homepage eyebrow says that this is a demo website of a fictional IT company (German: „Demo-Website einer erfundenen IT-Firma“).
- Built with Sproutsite 0.7.1: Minimal centers its heroes; Immersive has a smaller hero title and eyebrows that start with `//`.

## [0.1.2] - 2026-12-13

### Added

- `robots.txt` that allows all crawlers, so requests for it no longer end in a 404. Indexing stays blocked by the `X-Robots-Tag: noindex` header on the server.

## [0.1.1] - 2026-12-13

### Added

- `npm run preview:themes` serves the theme builds side by side on http://localhost:4401 (Default), 4402 (Minimal) and 4403 (Immersive), with folder index pages, trailing-slash redirects and the 404 page as on the production server.

## [0.1.0] - 2026-12-13

### Added

- Ferncastle IT, a bilingual demo website (English and German) for a fictional IT consultancy, built with Sproutsite 0.7 once per official theme: Default, Minimal and Immersive.
- Build script `npm run build:themes`, which builds every theme into its own folder in `dist/` with the matching production URL `https://demo-<theme>.sproutsite.dev`.
- The footer links to the other theme demos and shows the demo version and the Sproutsite version it was built with.
- GitHub Actions workflow that builds all themes on every push, on pull requests and weekly against the newest Sproutsite patch release.
