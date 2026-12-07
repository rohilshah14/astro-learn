export interface FooterLink {
	label: string;
	href: string;
}

export interface FooterColumn {
	title: string;
	links: FooterLink[];
}

export interface FooterPhone {
	flag: string;
	number: string;
	href: string;
}

export const footerData = {
	estimation: {
		title: 'Get free estimation',
		email: 'info@krishaweb.com',
	},
	jobs: {
		title: 'Apply for job',
		email: 'career@krishaweb.com',
		phone: '+91 7874109182',
		phoneHref: 'tel:+917874109182',
	},
	sales: {
		title: 'Talk to our sales team',
		phones: [
			{
				flag: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2025/09/16055901/usa.svg',
				number: '+1-310-606-2426',
				href: 'tel:+13106062426',
			},
			{
				flag: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2025/09/16055901/usa.svg',
				number: '+1-425-435-1635',
				href: 'tel:+14254351635',
			},
			{
				flag: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2026/05/15105422/australia.svg',
				number: '+61 452631311',
				href: 'tel:+61452631311',
			},
			{
				flag: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2025/09/16055857/india-flag-icon.svg',
				number: '+91 9426064290',
				href: 'tel:+919426064290',
			},
			{
				flag: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2025/09/16055857/india-flag-icon.svg',
				number: '+91 9823055057',
				href: 'tel:+919823055057',
			},
		] as FooterPhone[],
	},
	columns: [
		{
			title: 'Company',
			links: [
				{ label: 'Home', href: '/' },
				{ label: 'About Us', href: '#about' },
				{ label: 'Capabilities', href: '#capabilities' },
				{ label: 'Hire Experts', href: '#hire-experts' },
				{ label: 'Work', href: '#work' },
				{ label: 'Blog', href: '#blog' },
				{ label: 'Career', href: '#career' },
				{ label: 'Contact Us', href: '#contact-us' },
				{ label: 'Locations', href: '#locations' },
			],
		},
		{
			title: 'Capabilities',
			links: [
				{ label: 'UI/UX Design', href: '#ui-ux-design' },
				{ label: 'Web Design', href: '#web-design' },
				{ label: 'AI Solutions', href: '#ai-solutions' },
				{ label: 'Web Development', href: '#web-development' },
				{ label: 'Web App Development', href: '#web-app-development' },
				{ label: 'Software Development', href: '#software-development' },
				{ label: 'Digital Transformation', href: '#digital-transformation' },
				{ label: 'Digital Marketing', href: '#digital-marketing' },
			],
		},
		{
			title: 'Industries',
			links: [
				{ label: 'Education', href: '#education' },
				{ label: 'Health Care', href: '#health-care' },
				{ label: 'Manufacturing', href: '#manufacturing' },
				{ label: 'Government', href: '#government' },
				{ label: 'Retail', href: '#retail' },
				{ label: 'Real Estate', href: '#real-estate' },
				{ label: 'Banking and Finance', href: '#banking-and-finance' },
				{ label: 'Media and Entertainment', href: '#media-and-entertainment' },
			],
		},
		{
			title: 'Technologies',
			links: [
				{ label: 'WordPress', href: '#wordpress' },
				{ label: 'Drupal', href: '#drupal' },
				{ label: 'Magento', href: '#magento' },
				{ label: 'Shopify', href: '#shopify' },
				{ label: 'Laravel', href: '#laravel' },
				{ label: 'PHP', href: '#php' },
				{ label: 'React JS', href: '#react-js' },
				{ label: 'WebFlow', href: '#webflow' },
			],
		},
	] as FooterColumn[],
	bottom: {
		privacyText: 'Privacy Policy',
		privacyHref: '#privacy-policy',
		copyright: '© 2026 KrishaWeb All rights reserved.',
	},
};
