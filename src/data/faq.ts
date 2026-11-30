export interface FaqItemData {
	id: string;
	question: string;
	answer: string;
	defaultOpen?: boolean;
}

export const faqHeader = {
	title: 'Frequently Asked Questions',
	subtitle:
		'If you’re considering KrishaWeb as your digital partner, these answers should help you get a clearer picture of who we are and how we work.',
};

export const faqItems: FaqItemData[] = [
	{
		id: 'what-does-krishaweb-do',
		question: 'What does KrishaWeb do?',
		answer:
			'KrishaWeb is a full-service digital agency specializing in web design, custom web development, eCommerce solutions, digital marketing, and AI-enabled engineering for businesses worldwide.',
		defaultOpen: true,
	},
	{
		id: 'what-services-does-krishaweb-offer',
		question: 'What services does KrishaWeb offer?',
		answer:
			'We offer UI/UX design, custom WordPress, Shopify, and headless web development, full-stack web applications, SEO, performance optimization, and ongoing maintenance and support.',
	},
	{
		id: 'how-much-does-a-website-cost',
		question: 'How much does a website or project cost?',
		answer:
			'Project pricing depends on scope, complexity, and timeline. We provide transparent, tailored estimates after an initial discovery call so you know exactly what is included.',
	},
	{
		id: 'how-long-does-a-typical-project-take',
		question: 'How long does a typical project take?',
		answer:
			'A standard marketing website typically takes 4 to 8 weeks from discovery to launch, while larger custom web applications or eCommerce builds may take 8 to 16 weeks.',
	},
	{
		id: 'how-does-krishaweb-use-ai',
		question: 'How does KrishaWeb use AI?',
		answer:
			'AI is built into how we work, not just something we sell. We use it across development, design, marketing, QA, and operations to deliver faster, while our specialists own the strategy, quality, and results. You get the speed of AI with the safety of senior engineering behind every build.',
	},
	{
		id: 'can-you-redesign-or-fix-an-existing-website',
		question: 'Can you redesign or fix an existing website?',
		answer:
			'Yes. We regularly audit, redesign, and modernize existing websites to improve visual appeal, Core Web Vitals, accessibility, security, and conversion rates.',
	},
	{
		id: 'do-you-work-with-businesses-outside-us-and-india',
		question: 'Do you work with businesses outside the US and India?',
		answer:
			'Yes, we partner with clients across North America, Europe, the Middle East, Australia, and Asia, with overlapping communication hours and dedicated project managers.',
	},
	{
		id: 'do-you-work-with-agencies',
		question: 'Do you work with agencies?',
		answer:
			'Yes, we collaborate with creative, branding, and marketing agencies as a white-label or dedicated development partner to help them scale their technical delivery.',
	},
	{
		id: 'will-i-own-everything-you-build',
		question: 'Will I own everything you build?',
		answer:
			'Absolutely. Upon final payment, you receive full ownership of all custom code, design assets, repositories, and intellectual property created for your project.',
	},
];
