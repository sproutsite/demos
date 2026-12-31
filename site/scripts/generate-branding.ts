// Generates the logo and favicons of each official theme into
// public/branding/themes/<theme>/: the monochrome Sproutsite symbol from
// branding/sproutsite-symbol-mono-navy.svg, recolored in the theme's primary
// color on a transparent background, like Sproutsite's own icons.
// logo-on-dark.svg, for the header over the hero and the footer, and
// favicon.svg in a dark color scheme use a lighter tint of that color.
// build-themes.ts points site.yaml at the set of the theme it builds.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Primary color and brand surface of each official theme, as in the theme
// palettes of Sproutsite (src/themes/base/colors.ts). The brand surface is
// the dark hero and footer background behind logo-on-dark.svg.
const themes = {
    default: { color: '#134b70', brand: '#071a36' },
    minimal: { color: '#2f6b5a', brand: '#2f6b5a' },
    immersive: { color: '#0e6670', brand: '#0a2a30' },
    warm: { color: '#a63d24', brand: '#4a1f14' },
    studio: { color: '#141414', brand: '#141414' },
    tech: { color: '#a78bfa', brand: '#120f2e' },
} as const;

const sourceColor = '#0b1f3a';
const source = await readFile(
    new URL('../branding/sproutsite-symbol-mono-navy.svg', import.meta.url),
    'utf8',
);
if (!source.includes(sourceColor))
    throw new Error(`The source symbol must be filled with ${sourceColor}.`);

/** Mixes `share` white into a #rrggbb color. */
const lighten = (color: string, share: number) =>
    '#' +
    [1, 3, 5]
        .map((index) => {
            const channel = Number.parseInt(color.slice(index, index + 2), 16);
            return Math.round(channel + (255 - channel) * share)
                .toString(16)
                .padStart(2, '0');
        })
        .join('');

/** Relative luminance of a #rrggbb color (WCAG 2). */
const luminance = (color: string) => {
    const [red, green, blue] = [1, 3, 5].map((index) => {
        const channel =
            Number.parseInt(color.slice(index, index + 2), 16) / 255;
        return channel <= 0.04045
            ? channel / 12.92
            : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red! + 0.7152 * green! + 0.0722 * blue!;
};

/** WCAG contrast ratio of two #rrggbb colors. */
const contrast = (first: string, second: string) => {
    const [light, dark] = [luminance(first), luminance(second)].sort(
        (a, b) => b - a,
    );
    return (light! + 0.05) / (dark! + 0.05);
};

/**
 * The tint for dark surfaces and a dark color scheme: at least 30 % white,
 * more until the symbol reaches 3:1 against a dark browser tab bar such as
 * #202124 and against the theme's brand surface. A sage or near-black
 * primary color needs more white than navy or brick.
 */
const darkTint = (color: string, brand: string) => {
    let share = 0.3;
    const tint = () => lighten(color, share);
    while (Math.min(contrast(tint(), '#202124'), contrast(tint(), brand)) < 3)
        share += 0.05;
    return tint();
};

/** The source symbol, recolored. */
const icon = (color: string) => source.replaceAll(sourceColor, color);

/** The symbol with a lighter fill for dark color schemes. */
const adaptiveIcon = (color: string, dark: string) =>
    icon(color)
        .replaceAll(`fill="${color}"`, `class="symbol" fill="${color}"`)
        .replace(
            /(<svg[^>]*>)/,
            `$1<style>@media (prefers-color-scheme: dark){.symbol{fill:${dark}}}</style>`,
        );

const png = (svg: string, size: number) =>
    sharp(Buffer.from(svg), { density: 300 })
        .resize(size, size)
        .png()
        .toBuffer();

/** An ICO file with lossless PNG frames. */
const ico = (frames: { size: number; data: Buffer }[]) => {
    const directory = Buffer.alloc(6 + 16 * frames.length);
    directory.writeUInt16LE(1, 2);
    directory.writeUInt16LE(frames.length, 4);
    let offset = directory.length;
    frames.forEach(({ size, data }, index) => {
        const start = 6 + index * 16;
        directory[start] = directory[start + 1] = size;
        directory.writeUInt16LE(1, start + 4);
        directory.writeUInt16LE(32, start + 6);
        directory.writeUInt32LE(data.length, start + 8);
        directory.writeUInt32LE(offset, start + 12);
        offset += data.length;
    });
    return Buffer.concat([directory, ...frames.map(({ data }) => data)]);
};

for (const [theme, { color, brand }] of Object.entries(themes)) {
    const dark = darkTint(color, brand);
    const output = new URL(
        `../public/branding/themes/${theme}/`,
        import.meta.url,
    );
    await mkdir(output, { recursive: true });
    // Only the SVG can follow the color scheme; the raster files keep the
    // theme color.
    const favicon = icon(color);
    await writeFile(new URL('favicon.svg', output), adaptiveIcon(color, dark));
    await writeFile(new URL('logo.svg', output), favicon);
    await writeFile(new URL('logo-on-dark.svg', output), icon(dark));
    const frames = await Promise.all(
        [16, 32, 48].map(async (size) => ({
            size,
            data: await png(favicon, size),
        })),
    );
    await writeFile(new URL('favicon.ico', output), ico(frames));
    await writeFile(
        new URL('apple-touch-icon.png', output),
        await png(favicon, 180),
    );
    for (const size of [192, 512])
        await writeFile(
            new URL(`icon-${size}.png`, output),
            await png(favicon, size),
        );
    console.log(`Generated logo and favicons for ${theme}.`);
}
