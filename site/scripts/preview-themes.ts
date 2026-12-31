// Serves the theme builds from ../dist/<theme>/ side by side, one port per
// theme, like the production server: folders serve their index.html and
// unknown paths get 404.html with status 404. Run `npm run build:themes`
// first; stop with Ctrl+C. A small Node server is used because
// `astro preview` may detach into the background and outlive this script.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ports = {
    default: 4401,
    minimal: 4402,
    immersive: 4403,
    warm: 4404,
    studio: 4405,
    tech: 4406,
} as const;
type Theme = keyof typeof ports;
const themes = Object.keys(ports) as Theme[];

const output = (theme: Theme) =>
    fileURLToPath(new URL(`../../dist/${theme}/`, import.meta.url));

const types: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2',
    '.wasm': 'application/wasm',
};

const requested = process.argv.slice(2);
for (const name of requested)
    if (!themes.includes(name as Theme))
        throw new Error(
            `Unknown theme "${name}". Expected one of: ${themes.join(', ')}.`,
        );
const selected = (requested.length ? requested : themes) as Theme[];

const missing = selected.filter((theme) => !existsSync(output(theme)));
if (missing.length)
    throw new Error(
        `No build for ${missing.join(', ')}. Run "npm run build:themes" first.`,
    );

const isFile = (path: string) => existsSync(path) && statSync(path).isFile();

const servers = selected.map((theme) => {
    const root = output(theme);
    const server = createServer((request, response) => {
        let pathname: string;
        try {
            pathname = decodeURIComponent(
                new URL(request.url ?? '/', 'http://localhost').pathname,
            );
        } catch {
            response.writeHead(400).end();
            return;
        }
        const target = normalize(join(root, pathname));
        const inside = target.startsWith(root);
        let file = target.endsWith(sep) ? join(target, 'index.html') : target;
        if (inside && !isFile(file) && isFile(join(file, 'index.html'))) {
            // Folders without a trailing slash redirect, as on Nginx.
            response.writeHead(301, { Location: `${pathname}/` }).end();
            return;
        }
        let status = 200;
        if (!inside || !isFile(file)) {
            file = join(root, '404.html');
            status = 404;
        }
        response.writeHead(status, {
            'Content-Type': types[extname(file)] ?? 'application/octet-stream',
        });
        createReadStream(file).pipe(response);
    });
    server.listen(ports[theme], 'localhost');
    console.log(`${theme.padEnd(9)} http://localhost:${ports[theme]}/`);
    return server;
});
console.log('Press Ctrl+C to stop.');

const stop = () => {
    for (const server of servers) {
        server.close();
        server.closeAllConnections();
    }
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
