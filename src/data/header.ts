export interface DropdownCard {
	title: string;
	description: string;
	href: string;
}

export interface BrandLink {
	name: string;
	href: string;
	badgeColor: string;
	badgeText: string;
}

export interface NavDropdown {
	heading: string;
	subheading: string;
	cards: DropdownCard[];
	brandsHeading: string;
	brandsSubheading: string;
	brands: BrandLink[];
}

export interface NavItem {
	id: string;
	label: string;
	href: string;
	hasDropdown?: boolean;
	dropdown?: NavDropdown;
}

const defaultBrands = {
	brandsHeading: 'Our Specialized Brands',
	brandsSubheading:
		'A portfolio of specialized businesses delivering expertise in AI solutions, video production, and digital products.',
	brands: [
		{ name: 'KrishaStudio', href: '#krishastudio', badgeColor: '#be185d', badgeText: 'KS' },
		{ name: 'KrishaStore', href: '#krishastore', badgeColor: '#0284c7', badgeText: 'K' },
	],
};

export const headerData = {
	logoText: 'KrishaWeb',
	logoHref: '/',
	navItems: [
		{
			id: 'about',
			label: 'About',
			href: '#about',
			hasDropdown: true,
			dropdown: {
				heading: 'About',
				subheading: 'Learn more about our story, team, and values.',
				cards: [
					{ title: 'Who We Are', description: 'Our journey since 2008 and the people behind the work.', href: '#who-we-are' },
					{ title: 'Leadership', description: 'Meet the experienced team guiding every engagement.', href: '#leadership' },
					{ title: 'Careers', description: 'Join our growing team of engineers, designers, and marketers.', href: '#careers' },
					{ title: 'Partnerships', description: 'Technology and agency alliances that power our delivery.', href: '#partnerships' },
				],
				...defaultBrands,
			},
		},
		{
			id: 'white-label',
			label: 'White Label',
			href: '#white-label',
			hasDropdown: true,
			dropdown: {
				heading: 'White Label',
				subheading: 'Dedicated engineering and creative capacity for agencies.',
				cards: [
					{ title: 'Agency Partnerships', description: 'Scale your delivery without adding full-time overhead.', href: '#agency-partnerships' },
					{ title: 'Dedicated Teams', description: 'Embedded developers and designers working under your brand.', href: '#dedicated-teams' },
				],
				...defaultBrands,
			},
		},
		{
			id: 'capabilities',
			label: 'Capabilities',
			href: '#capabilities',
			hasDropdown: true,
			dropdown: {
				heading: 'Capabilities',
				subheading: 'End-to-end design, engineering, AI, and growth services.',
				cards: [
					{ title: 'Web & Custom Dev', description: 'Scalable platforms, APIs, and modern web applications.', href: '#web-dev' },
					{ title: 'AI Solutions', description: 'Practical AI integration, automation, and vibe coding.', href: '#ai-solutions' },
					{ title: 'UI/UX Design', description: 'Research-backed interfaces built for conversion.', href: '#ui-ux' },
					{ title: 'Inbound Marketing', description: 'SEO, content, and demand generation that compounds.', href: '#marketing' },
				],
				...defaultBrands,
			},
		},
		{
			id: 'solutions',
			label: 'Solutions',
			href: '#solutions',
			hasDropdown: true,
			dropdown: {
				heading: 'Solutions',
				subheading: 'Tailored approaches for startups, enterprises, and agencies.',
				cards: [
					{ title: 'Enterprise Modernization', description: 'Upgrade legacy systems with zero-downtime architecture.', href: '#enterprise' },
					{ title: 'Startup MVP', description: 'Go from idea to production-ready product fast.', href: '#startup-mvp' },
				],
				...defaultBrands,
			},
		},
		{
			id: 'work',
			label: 'Work',
			href: '#work',
			hasDropdown: false,
		},
		{
			id: 'resources',
			label: 'Resources',
			href: '#resources',
			hasDropdown: true,
			dropdown: {
				heading: 'Resources',
				subheading: 'Guides, articles and downloads to help you make better decisions.',
				cards: [
					{ title: 'Blog', description: 'Practical articles on development, design and digital marketing.', href: '#blog' },
					{ title: 'Events', description: 'Webinars and industry events from the KrishaWeb team.', href: '#events' },
					{ title: 'News', description: 'News from the KrishaWeb team.', href: '#news' },
					{ title: 'Downloads', description: 'Templates and guides you can use on your next project.', href: '#downloads' },
				],
				...defaultBrands,
			},
		},
	] as NavItem[],
	ctaText: 'Contact Us',
	ctaHref: '#contact-us',
};
