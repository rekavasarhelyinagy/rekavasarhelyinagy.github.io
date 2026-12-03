export const languages = {
	en: 'English',
	sv: 'Svenska',
	hu: 'Magyar',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

// UI strings (nav, buttons, footer). Add sv/hu entries when translating;
// missing keys fall back to English.
export const ui = {
	en: {
		'site.title': 'Réka – Portfolio',
		'site.description':
			'UX research, UI design, graphic design and front-end development by Réka.',
		'nav.home': 'Home',
		'nav.projects': 'Projects',
		'nav.about': 'About Me',
		'nav.contact': 'Contact',
		'hero.title': 'Hi, I’m Réka!',
		'hero.intro':
			'I blend UX research, UI design, graphic design, and front-end development to create digital experiences that leave an impact',
		'hero.cta.work': 'Check out my Work!',
		'hero.cta.cv': 'View my CV!',
		'projects.title': 'My Projects',
		'projects.latest': 'My Latest Projects',
		'projects.cta': 'Check out my other projects!',
		'projects.filterLabel': 'Filter projects',
		'projects.filter.all': 'All',
		'projects.empty': 'No projects in this category yet.',
		'case.back': '← All projects',
		'case.backFooter': 'Back to all projects',
		'case.more': 'More projects',
	},
	sv: {},
	hu: {},
} satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
	return function t(key: UiKey) {
		return (ui[lang] as Record<string, string>)[key] ?? ui[defaultLang][key];
	};
}
