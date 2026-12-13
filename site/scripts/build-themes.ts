// Builds the demo website once per official Sproutsite theme into
// ../dist/<theme>/. Only two things change per build: the theme the website
// extends (src/themes/website/theme.ts) and the production URL in
// src/content/site.yaml. Both files are restored afterwards, also on failure.
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const themes = ['default', 'minimal', 'immersive'] as const;
type Theme = (typeof themes)[number];

const project = fileURLToPath(new URL('../', import.meta.url));
const themeFile = fileURLToPath(
    new URL('../src/themes/website/theme.ts', import.meta.url),
);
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

const originalTheme = readFileSync(themeFile, 'utf8');
const originalSite = readFileSync(siteFile, 'utf8');
const urlLine = /^url: .*$/m;
if (!originalTheme.includes('defaultTheme'))
    throw new Error(`${themeFile} must extend defaultTheme.`);
if (!urlLine.test(originalSite))
    throw new Error(`${siteFile} must contain a top-level url.`);

try {
    for (const theme of selected) {
        writeFileSync(
            themeFile,
            originalTheme.replaceAll('defaultTheme', `${theme}Theme`),
        );
        writeFileSync(
            siteFile,
            originalSite.replace(
                urlLine,
                `url: https://demo-${theme}.sproutsite.dev`,
            ),
        );
        rmSync(output(theme), { recursive: true, force: true });
        console.log(`Building ${theme} → dist/${theme}/`);
        execFileSync('npx', ['astro', 'build', '--outDir', output(theme)], {
            cwd: project,
            stdio: 'inherit',
        });
    }
} finally {
    writeFileSync(themeFile, originalTheme);
    writeFileSync(siteFile, originalSite);
}
console.log(`Built ${selected.join(', ')}.`);
