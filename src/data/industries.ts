export interface IndustryItemData {
	title: string;
	description: string;
	image: string;
	ctaText: string;
	ctaHref: string;
}

export const industriesHeader = {
	title: 'Industries We Work With',
	subtitle:
		'Software that works for a healthcare provider looks nothing like software for a SaaS company or a retailer. We bring sector context to every build, so you are not paying us to learn your industry on your budget.',
};

export const industriesItems: IndustryItemData[] = [
	{
		title: 'Government',
		description:
			'We develop secure and accessible digital citizen portals and e-Governance solutions that meet compliance standards while remaining easy to use for both administrators and citizens.',
		image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=640&q=80',
		ctaText: 'Learn More',
		ctaHref: '#government',
	},
	{
		title: 'Retail',
		description:
			'We help retail businesses improve performance and efficiency through custom IT solutions, including POS systems, eCommerce platforms, CRM tools, and omnichannel workflows.',
		image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=640&q=80',
		ctaText: 'Learn More',
		ctaHref: '#retail',
	},
	{
		title: 'Real Estate',
		description:
			'We build digital platforms for real estate businesses, including CRM systems and automation tools that help brokers, developers, and property managers streamline sales.',
		image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=640&q=80',
		ctaText: 'Learn More',
		ctaHref: '#real-estate',
	},
	{
		title: 'Banking and Finance',
		description:
			'We create secure, scalable technology solutions for corporate, commercial, and fintech banks, with a strong focus on compliance, performance, and long-term stability.',
		image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=640&q=80',
		ctaText: 'Learn More',
		ctaHref: '#banking-and-finance',
	},
	{
		title: 'Media and Entertainment',
		description:
			'We deliver tailored digital solutions for media and entertainment companies, including content platforms, streaming apps, and rights management systems.',
		image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=640&q=80',
		ctaText: 'Learn More',
		ctaHref: '#media-and-entertainment',
	},
];
