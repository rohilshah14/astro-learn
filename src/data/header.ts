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

export interface NavFeatured {
	title: string;
	image: string;
	ctaText: string;
	ctaHref: string;
}

export interface NavDropdown {
	heading: string;
	subheading: string;
	cards: DropdownCard[];
	featured?: NavFeatured;
	brandsHeading?: string;
	brandsSubheading?: string;
	brands?: BrandLink[];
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
				heading: 'About Us',
				subheading: 'Meet the team and the thinking behind everything we build.',
				cards: [
					{ title: 'About KrishaWeb', description: 'Building digital products for global businesses since 2008.', href: '#about-krishaweb' },
					{ title: 'Our Process', description: 'How we scope, build and hand over every project we take on.', href: '#our-process' },
					{ title: 'Teams', description: 'The people who design, build and ship your project.', href: '#teams' },
					{ title: 'Career', description: 'Open roles for developers, designers and strategists who want real work.', href: '#career' },
				],
				featured: {
					title: 'AI, Design & Development for businesses worldwide, on the ground in the US, Australia and India.',
					image: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2023/05/22064038/Untitled-1.png',
					ctaText: 'Explore More >>',
					ctaHref: '#explore-more',
				},
			},
		},
		{
			id: 'white-label',
			label: 'White Label',
			href: '#white-label',
			hasDropdown: true,
			dropdown: {
				heading: 'White Label Solutions',
				subheading: 'Our work. Your brand. Everything your clients need, delivered under your name.',
				cards: [
					{ title: 'White Label Design', description: 'Pixel-perfect UI/UX and web design delivered under your brand, on your timeline.', href: '#white-label-design' },
					{ title: 'White Label Development', description: 'Full-stack web development for agencies who need reliable delivery without the overhead.', href: '#white-label-development' },
					{ title: 'White Label Vibe Coding & AI Development', description: 'AI development and vibe coding delivered as your own - AI builds rescued, productionized, and shipped, branded for you.', href: '#white-label-ai' },
					{ title: 'White Label Digital Marketing', description: 'SEO, paid media, and content strategy delivered as your own - built for your clients, branded for you.', href: '#white-label-marketing' },
				],
				featured: {
					title: 'White Label Partner Scorecard: Score Partners Before You Sign',
					image: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2026/09/11110857/White-Label-Development-Partner-Scorecard.webp',
					ctaText: 'Download Now >>',
					ctaHref: '#download-scorecard',
				},
			},
		},
		{
			id: 'capabilities',
			label: 'Capabilities',
			href: '#capabilities',
		},
		{
			id: 'solutions',
			label: 'Solutions',
			href: '#solutions',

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
