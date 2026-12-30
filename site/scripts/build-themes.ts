// Builds the demo website once per official Sproutsite theme into
// ../dist/<theme>/. SPROUTSITE_THEME selects the theme for each build; the
// production URL and the favicon set in src/content/site.yaml change per build
// and are restored afterwards, also on failure.
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const themes = ['default', 'minimal', 'immersive', 'warm'] as const;
type Theme = (typeof themes)[number];

const project = fileURLToPath(new URL('../', import.meta.url));
const siteFile = fileURLToPath(
    new URL('../src/content/site.yaml', import.meta.url),
);
const output = (theme: Theme) =>
    fileURLToPath(new URL(`../../dist/${theme}/`, import.meta.url));

const requested = process.argv.slice(2);
for (const name of requested)
    if (!themes.includes(name as Theme))
        throw new Error(
            `Unknown theme "${name}". Expected one of: ${themes.join(', ')}.`,
        );
const selected = (requested.length ? requested : themes) as Theme[];

const originalSite = readFileSync(siteFile, 'utf8');
const urlLine = /^url: .*$/m;
if (!urlLine.test(originalSite))
    throw new Error(`${siteFile} must contain a top-level url.`);
const favicons = '/branding/favicons/default/';
if (!originalSite.includes(favicons))
    throw new Error(`${siteFile} must use the favicons in ${favicons}.`);

try {
    for (const theme of selected) {
        writeFileSync(
            siteFile,
            originalSite
                .replace(urlLine, `url: https://demo-${theme}.sproutsite.dev`)
                .replaceAll(favicons, `/branding/favicons/${theme}/`),
        );
        rmSync(output(theme), { recursive: true, force: true });
        console.log(`Building ${theme} → dist/${theme}/`);
        execFileSync('npx', ['astro', 'build', '--outDir', output(theme)], {
            cwd: project,
            stdio: 'inherit',
            env: { ...process.env, SPROUTSITE_THEME: theme },
        });
    }
} finally {
    writeFileSync(siteFile, originalSite);
}
console.log(`Built ${selected.join(', ')}.`);
