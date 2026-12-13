# Sproutsite theme demos

[![Build theme demos](https://github.com/sproutsite/demos/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/sproutsite/demos/actions/workflows/build.yml)
[![Release](https://img.shields.io/github/v/release/sproutsite/demos?logo=github&sort=semver)](https://github.com/sproutsite/demos/releases)
[![Sproutsite version](https://img.shields.io/github/package-json/dependency-version/sproutsite/demos/sproutsite?filename=site%2Fpackage.json&logo=npm&label=sproutsite)](https://www.npmjs.com/package/sproutsite)
[![License](https://img.shields.io/github/license/sproutsite/demos)](https://github.com/sproutsite/demos/blob/main/LICENSE)
[![Documentation](https://img.shields.io/badge/docs-sproutsite.dev-0875C9)](https://sproutsite.dev/documentation/)

One website, built once per official [Sproutsite](https://sproutsite.dev/) theme:

| Theme     | Demo                                   |
| --------- | -------------------------------------- |
| Default   | https://demo-default.sproutsite.dev/   |
| Minimal   | https://demo-minimal.sproutsite.dev/   |
| Immersive | https://demo-immersive.sproutsite.dev/ |

The website belongs to Ferncastle IT, a fictional IT consultancy for small offices. It is bilingual: English at `/`, German under `/de/`. Pages, texts and settings are identical in every demo; only the theme changes.

The repository also checks that Sproutsite and its themes work together in a website created with `npm create sproutsite@latest`, installed from npm like any other website.

## Structure

```text
site/                     the website, created with create-sproutsite
    src/content/          pages, blog articles and site.yaml
    scripts/build-themes.ts
dist/<theme>/             build output per theme (ignored by Git)
VERSION, CHANGELOG.md     version and release notes of the demos
docs/images.md            prompts and provenance of the demo images
```

## Commands

Run them in `site/` with the Node.js version from `site/.nvmrc`.

| Command                             | What it does                                                                                                                     |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `npm ci`                            | Installs the locked dependencies.                                                                                                |
| `npm run dev`                       | Previews the website with the Default theme.                                                                                     |
| `npm run check`                     | Checks content, TypeScript and that the demo version matches everywhere.                                                         |
| `npm run build:themes`              | Builds all themes into `dist/default/`, `dist/minimal/`, `dist/immersive/`.                                                      |
| `npm run build:themes -- minimal`   | Builds only the named themes.                                                                                                    |
| `npm run preview:themes`            | Serves the builds from `build:themes` on http://localhost:4401 (Default), 4402 (Minimal) and 4403 (Immersive). Stop with Ctrl+C. |
| `npm run preview:themes -- minimal` | Serves only the named themes.                                                                                                    |

`build:themes` changes two things per build and restores both afterwards: the theme that `src/themes/website/theme.ts` extends, and the `url` in `src/content/site.yaml`, so canonical links and the sitemap point to the theme's own subdomain.

`preview:themes` serves the existing builds and does not rebuild them: run `npm run build:themes` first and again after every change. Like the production server, it serves `index.html` for folders, redirects folder paths without a trailing slash and answers unknown paths with `404.html` and status 404.

To preview another theme locally, change `defaultTheme` in `src/themes/website/theme.ts` to `minimalTheme` or `immersiveTheme` and restart `npm run dev`. Do not commit that change.

## Test against an unreleased Sproutsite

Before a Sproutsite release, build the demos against the local core:

```sh
cd ../sproutsite && npm pack
cd ../demos/site && npm install ../../sproutsite/sproutsite-<version>.tgz
npm run build:themes
git checkout package.json package-lock.json
```

## Versions and releases

The demos have their own version, independent of Sproutsite. The footer of every demo shows it with a link to its GitHub release, next to the Sproutsite version the demo was built with.

Raise the version when the content, settings or build of the demos change in a way worth noting, for example new pages or a switch to a new Sproutsite minor version:

1. Add the release to `CHANGELOG.md` (Keep a Changelog) and set the version in `VERSION`.
2. Set the same version in `site/package.json` and both root `version` fields of `site/package-lock.json`.
3. Update the label and link of the version entry under `footer.links` in `site/src/content/site.yaml` and `site.de.yaml`.
4. Run `npm run check` in `site/`; it fails if one of these places differs.
5. Commit as `Release <version>`, then tag `<version>` (without `v`, as in Sproutsite) and create the GitHub release.

## Deployment

Each folder in `dist/` is a static website for its subdomain. The demos duplicate each other's content, so serve them with `X-Robots-Tag: noindex` to keep sproutsite.dev as the indexed site.

## License

Apache License 2.0. See [LICENSE](LICENSE) and the Sproutsite notices in `site/`.
