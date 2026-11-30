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
];
