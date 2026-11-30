export interface WhatWeDoItemData {
	number: string;
	title: string;
	description: string;
	ctaText: string;
	ctaHref: string;
	variant: 'gray' | 'white';
}

export const whatWeDoHeader = {
	title: 'What We Do',
	subtitle:
		'Everything you need to build, run, and grow a modern digital business, from one team, under one roof.',
};

export const whatWeDoItems: WhatWeDoItemData[] = [
	{
		number: '01',
		title: 'AI & Automation',
		description:
			'AI strategy, readiness, automation, agents, generative and custom AI, and AI-powered software, built where they create real value, not where they make a headline. We also help you redesign how your business works around AI, so the result is measurable output, not just another tool.',
		ctaText: 'Learn More',
		ctaHref: '#ai-automation',
		variant: 'gray',
	},
	{
		number: '02',
		title: 'Design & Experience',
		description:
			'Web design, UI/UX, product design, and brand identity, built to convert, not just to look good. From the first wireframe to a complete design system your team can run, we design for how real users behave and what actually drives action.',
		ctaText: 'Learn More',
		ctaHref: '#design-experience',
		variant: 'white',
	},
	{
		number: '03',
		title: 'Development',
		description:
			'Web, software, and application development, eCommerce, SaaS, CMS, and API work, engineered to scale and documented so your team owns it. And through vibe coding, we build fast with AI, then finish properly with senior engineers, or rescue an AI build that stalled before launch.',
		ctaText: 'Learn More',
		ctaHref: '#development',
		variant: 'gray',
	},
	{
		number: '04',
		title: 'Growth & Transformation',
		description:
			'SEO, AEO/GEO, content, paid, and social media to grow demand, plus digital transformation, IT consulting, and staff augmentation for teams that need capacity fast. Whether you need more leads or a clearer technology direction, we bring the strategy and the people to deliver it.',
		ctaText: 'Learn More',
		ctaHref: '#growth-transformation',
		variant: 'white',
	},
	{
		number: '05',
		title: 'White-Label for Agencies',
		description:
			'White-label web development, design, AI development, and marketing, delivered under your brand and NDA. Your clients see your team; we stay invisible, so your agency can take on more work and wider capabilities without hiring a bigger in-house team.',
		ctaText: 'Learn More',
		ctaHref: '#white-label-agencies',
		variant: 'gray',
	},
];
