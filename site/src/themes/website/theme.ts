import { siteTheme, type SproutsiteTheme } from 'sproutsite/themes';

export default {
    name: 'website',
    extends: siteTheme,
    components: {
        Header: new URL('../../components/Header.astro', import.meta.url),
        Footer: new URL('../../components/Footer.astro', import.meta.url),
    },
} satisfies SproutsiteTheme;
