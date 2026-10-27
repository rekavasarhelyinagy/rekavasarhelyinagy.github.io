// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	i18n: {
		locales: ['en', 'sv', 'hu'],
		defaultLocale: 'en',
		routing: {
			// English lives at /, Swedish at /sv/, Hungarian at /hu/
			prefixDefaultLocale: false,
		},
	},
});
