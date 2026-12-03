// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The live address. If a custom domain is added later, change it here.
	site: 'https://rekavasarhelyinagy.github.io',

	i18n: {
		locales: ['en', 'sv', 'hu'],
		defaultLocale: 'en',
		routing: {
			// English lives at /, Swedish at /sv/, Hungarian at /hu/
			prefixDefaultLocale: false,
		},
	},
});
