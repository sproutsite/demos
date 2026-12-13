// Checks that the demo version is the same everywhere it appears: VERSION,
// package.json, package-lock.json, the newest CHANGELOG.md release and the
// version link in the footer of every site*.yaml.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const path = (relative: string) =>
    fileURLToPath(new URL(relative, import.meta.url));
const read = (relative: string) => readFileSync(path(relative), 'utf8');

const version = read('../../VERSION').trim();
if (!/^\d+\.\d+\.\d+$/.test(version))
    throw new Error(`VERSION must contain x.y.z, got "${version}".`);

const problems: string[] = [];
const expect = (where: string, actual: string | undefined) => {
    if (actual !== version)
        problems.push(
            `${where}: expected ${version}, got ${actual ?? 'nothing'}.`,
        );
};

expect('site/package.json', JSON.parse(read('../package.json')).version);
const lock = JSON.parse(read('../package-lock.json'));
expect('site/package-lock.json', lock.version);
expect('site/package-lock.json packages[""]', lock.packages?.['']?.version);
expect(
    'CHANGELOG.md newest release',
    /^## \[(\d+\.\d+\.\d+)\]/m.exec(read('../../CHANGELOG.md'))?.[1],
);

const releaseUrl = 'https://github.com/sproutsite/demos/releases/tag/';
const contentDirectory = '../src/content/';
for (const file of readdirSync(path(contentDirectory)))
    if (/^site(\.[a-z-]+)?\.yaml$/.test(file)) {
        const site = parse(read(contentDirectory + file));
        const links: { label?: string; href?: string }[] =
            site?.footer?.links ?? [];
        const link = links.find((entry) => entry.href?.startsWith(releaseUrl));
        if (!link) {
            problems.push(
                `src/content/${file}: footer.links needs a link to ${releaseUrl}${version}.`,
            );
            continue;
        }
        expect(
            `src/content/${file} footer link target`,
            link.href?.slice(releaseUrl.length),
        );
        expect(
            `src/content/${file} footer link label`,
            /(\d+\.\d+\.\d+)$/.exec(link.label ?? '')?.[1],
        );
    }

if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
}
console.log(`Demo version ${version} is consistent.`);
