// Generates one favicon set per official theme into
// public/branding/favicons/<theme>/: the monochrome Sproutsite symbol from
// branding/sproutsite-symbol-mono-navy.svg, recolored in the theme's primary
// color on the theme's page background. build-themes.ts points site.yaml at
// the set of the theme it builds.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Primary color and page background of each official theme, as in the
// theme palettes of Sproutsite (src/themes/base/colors.ts).
const themes = {
    default: { symbol: '#134b70', background: '#ffffff' },
    minimal: { symbol: '#2f6b5a', background: '#ffffff' },
    immersive: { symbol: '#0e6670', background: '#ffffff' },
    warm: { symbol: '#a63d24', background: '#fffaf4' },
} as const;

const sourceColor = '#0b1f3a';
const source = await readFile(
    new URL('../branding/sproutsite-symbol-mono-navy.svg', import.meta.url),
    'utf8',
);
const inner = /<svg[^>]*>([\s\S]*)<\/svg>/.exec(source)?.[1];
if (!inner?.includes(sourceColor))
    throw new Error(`The source symbol must be filled with ${sourceColor}.`);
const sourceSize = 254;

/** The symbol at `size` px, centered on a 64 × 64 tile. */
const icon = (
    colors: { symbol: string; background: string },
    size: number,
    radius: number,
) => {
    const offset = (64 - size) / 2;
    const symbol = inner.replaceAll(sourceColor, colors.symbol);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${colors.background}"/><g transform="translate(${offset} ${offset}) scale(${size / sourceSize})">${symbol}</g></svg>\n`;
};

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

for (const [theme, colors] of Object.entries(themes)) {
    const output = new URL(
        `../public/branding/favicons/${theme}/`,
        import.meta.url,
    );
    await mkdir(output, { recursive: true });
    // Browser tabs: a rounded light tile keeps the symbol visible on dark
    // tab bars. App icons: a full square; the system applies its own mask.
    const favicon = icon(colors, 48, 14);
    const appIcon = icon(colors, 40, 0);
    await writeFile(new URL('favicon.svg', output), favicon);
    const frames = await Promise.all(
        [16, 32, 48].map(async (size) => ({
            size,
            data: await png(favicon, size),
        })),
    );
    await writeFile(new URL('favicon.ico', output), ico(frames));
    await writeFile(
        new URL('apple-touch-icon.png', output),
        await png(appIcon, 180),
    );
    for (const size of [192, 512])
        await writeFile(
            new URL(`icon-${size}.png`, output),
            await png(appIcon, size),
        );
    console.log(`Generated favicons for ${theme}.`);
}
