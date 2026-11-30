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
		},
		{
			id: 'white-label',
			label: 'White Label',
			href: '#white-label',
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
