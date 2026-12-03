import type { ImageMetadata } from 'astro';
import tedx from '../assets/projects/tedx.png';
import hunor from '../assets/projects/hunor.png';
import plandocUi from '../assets/projects/plandoc-ui.jpg';
import rscWebshop from '../assets/projects/rsc-webshop.jpg';
import plandocLogo from '../assets/projects/plandoc-logo.jpg';
import loadingScreens from '../assets/projects/loading-screens.jpg';

// Filter buttons on the Projects page, in display order. "All" is added automatically.
export const projectFilters = [
	{ id: 'graphic-design', label: 'Graphic Design' },
	{ id: 'ux-ui', label: 'UX / UI' },
	{ id: 'web-development', label: 'Web Development' },
	{ id: 'branding', label: 'Branding' },
] as const;

export type ProjectFilter = (typeof projectFilters)[number]['id'];

export interface Project {
	id: string;
	title: string;
	// Filled chips under the title, in order
	labels: string[];
	// Outlined chip after the labels
	year?: string;
	// Which filter buttons show this card (a card can be in several)
	tags: ProjectFilter[];
	href?: string;
	image?: ImageMetadata;
	imageAlt?: string;
	// CSS object-position for the crop, e.g. '50% 65%' (default: centred)
	imagePosition?: string;
	// Shown instead of an image until one exists
	placeholderColor?: string;
}

// Order here = order on the Projects page
export const projects: Project[] = [
	{
		id: 'tedx',
		title: 'TEDxJU Event',
		labels: ['Graphic Design'],
		year: '2025',
		tags: ['graphic-design'],
		href: '/projects/tedx',
		image: tedx,
		imageAlt: 'TEDx Jönköping University poster with a red X, 22 Nov 2025',
	},
	{
		id: 'hunor',
		title: 'Hunor Branding',
		labels: ['Branding', 'Logo', 'Graphic Design'],
		year: '2025',
		tags: ['branding', 'graphic-design'],
		image: hunor,
		imageAlt: 'Hunor packaging standing on moss',
	},
	{
		id: 'plandoc-ui',
		title: 'PlanDoc UI',
		labels: ['UI Design'],
		year: '2024',
		tags: ['ux-ui'],
		image: plandocUi,
		imageAlt: 'PlanDoc website shown on desktop, laptop, tablet and phone',
	},
	{
		id: 'plandoc-logo',
		title: 'PlanDoc Logo',
		labels: ['Logo Design'],
		year: '2024',
		tags: ['graphic-design', 'branding'],
		image: plandocLogo,
		imageAlt: 'PlanDoc business cards with the green PlanDoc logo, floating on a dark green background',
	},
	{
		id: 'loading-screens',
		title: 'Loading Screens UX Research',
		labels: ['UX Research'],
		year: '2025',
		tags: ['ux-ui'],
		image: loadingScreens,
		imageAlt: 'Laptop showing a fish game on a "No Internet Connection" loading screen',
		imagePosition: '50% 40%',
	},
	{
		id: 'rsc-website',
		title: 'Op.RehabSkinCare Website',
		labels: ['Web Design & Development', 'Long-term UX/UI Optimization'],
		year: '2026',
		tags: ['web-development', 'ux-ui'],
		image: rscWebshop,
		imageAlt: 'Op.RehabSkinCare webshop on a laptop and phone, surrounded by skincare bottles',
		imagePosition: '50% 65%',
	},
	{
		id: 'rsc-designs',
		title: 'Op.RehabSkinCare Designs',
		labels: ['Graphic Design'],
		year: '2026',
		tags: ['graphic-design'],
		image: rscWebshop,
		imageAlt: 'Op.RehabSkinCare webshop on a laptop and phone, surrounded by skincare bottles',
	},
];

// The cards on the home page ("My Latest Projects"), in this order
export const featuredProjectIds = ['tedx', 'rsc-website', 'hunor', 'plandoc-ui'];

export const featuredProjects = featuredProjectIds
	.map((id) => projects.find((p) => p.id === id))
	.filter((p): p is Project => Boolean(p));
