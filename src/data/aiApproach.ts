export interface AiApproachItemData {
	title: string;
	description: string;
}

export const aiApproachHeader = {
	title: 'Most agencies talk about AI. We actually work with it carefully',
	description:
		'AI is part of how we deliver, but it does not run the show. Our people do. We use AI to move faster on the routine work, and then our experience and expertise make the decisions that actually matter. Here is what that looks like across the work and why it means better, faster results for you.',
	ctaText: 'Schedule a Call',
	ctaHref: '#schedule-call',
};

export const aiApproachItems: AiApproachItemData[] = [
	{
		title: 'AI + Design',
		description:
			'Before you build anything, you need to know what your data, infrastructure, and team can actually support. We audit all of it and tell you exactly where to start.',
	},
	{
		title: 'AI + Development',
		description:
			'We use AI coding tools to build and modernize software faster, then a senior engineer reviews, tests, and secures every line. AI never ships unchecked. You get the speed of AI with the safety of real engineering behind it.',
	},
	{
		title: 'AI + Marketing',
		description:
			'AI helps us research, draft, and test more than we could by hand. But our specialists own the strategy and the results, because AI can produce content, but it cannot decide what will actually move your business.',
	},
	{
		title: 'AI + QA',
		description:
			'AI-assisted testing helps us catch more issues earlier, across security, performance, and functionality. Our QA engineers still make the call on what is ready to ship, so quality rises as speed rises, instead of slipping.',
	},
	{
		title: 'AI + Delivery',
		description:
			'AI handles the routine project admin, documentation, reporting, and workflow, so more of our time goes into your product and less into overhead. The work still runs on people who know how to run it.',
	},
	{
		title: 'AI + Operations',
		description:
			'We have automated the internal processes that used to slow delivery down. That is how we turned overhead into output and how we kept our pricing competitive without cutting the human expertise that makes the work good.',
	},
];
