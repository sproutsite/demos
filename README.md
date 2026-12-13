# Sproutsite theme demos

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
docs/images.md            prompts and provenance of the demo images
```

## Commands

Run them in `site/` with the Node.js version from `site/.nvmrc`.

| Command                           | What it does                                                                |
| --------------------------------- | --------------------------------------------------------------------------- |
| `npm ci`                          | Installs the locked dependencies.                                           |
| `npm run dev`                     | Previews the website with the Default theme.                                |
| `npm run check`                   | Checks content and TypeScript.                                              |
| `npm run build:themes`            | Builds all themes into `dist/default/`, `dist/minimal/`, `dist/immersive/`. |
| `npm run build:themes -- minimal` | Builds only the named themes.                                               |

`build:themes` changes two things per build and restores both afterwards: the theme that `src/themes/website/theme.ts` extends, and the `url` in `src/content/site.yaml`, so canonical links and the sitemap point to the theme's own subdomain.

To preview another theme locally, change `defaultTheme` in `src/themes/website/theme.ts` to `minimalTheme` or `immersiveTheme` and restart `npm run dev`. Do not commit that change.

## Test against an unreleased Sproutsite

Before a Sproutsite release, build the demos against the local core:

```sh
cd ../sproutsite && npm pack
cd ../demos/site && npm install ../../sproutsite/sproutsite-<version>.tgz
npm run build:themes
git checkout package.json package-lock.json
```

## Deployment

Each folder in `dist/` is a static website for its subdomain. The demos duplicate each other's content, so serve them with `X-Robots-Tag: noindex` to keep sproutsite.dev as the indexed site.

## License

Apache License 2.0. See [LICENSE](LICENSE) and the Sproutsite notices in `site/`.
