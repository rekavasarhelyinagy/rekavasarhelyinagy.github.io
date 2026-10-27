import type { ImageMetadata } from 'astro';
import tedx from '../assets/projects/tedx.png';
import hunor from '../assets/projects/hunor.png';
import plandocUi from '../assets/projects/plandoc-ui.jpg';

export interface Project {
	title: string;
	category: string;
	href?: string;
	image?: ImageMetadata;
	imageAlt?: string;
	// Shown instead of an image until one exists
	placeholderColor?: string;
}

export const projects: Project[] = [
	{
		title: 'TEDx',
		category: 'Graphic Design',
		href: '/projects/tedx',
		image: tedx,
		imageAlt: 'TEDx Jönköping University poster with a red X, 22 Nov 2025',
	},
	{
		title: 'Hunor',
		category: 'Branding',
		image: hunor,
		imageAlt: 'Hunor packaging standing on moss',
	},
	{
		title: 'PlanDoc',
		category: 'UI Design',
		image: plandocUi,
		imageAlt: 'PlanDoc website shown on desktop, laptop, tablet and phone',
	},
	{ title: 'PlanDoc', category: 'Logo Design', placeholderColor: '#146427' },
	{ title: 'Loading Screens ...', category: 'UX Research', placeholderColor: '#145864' },
	{ title: 'Personal Branding?', category: '', placeholderColor: '#050f1f' },
];
