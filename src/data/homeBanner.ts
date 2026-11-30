export interface BannerStat {
	icon: string;
	alt: string;
	title: string;
	text: string;
}

export const homeBannerData = {
	tagLine: 'AI-Enabled Web Design & Development Agency',
	titlePrefix: 'Build Smarter. Deliver Faster.',
	titleHighlight: 'Grow With AI.',
	text: 'KrishaWeb is a full-service digital agency that rebuilt itself around AI. We combine 18 years of engineering and design with AI-accelerated delivery, so you get better software, faster, from a team that actually runs on AI.',
	primaryBtn: {
		text: 'Book a Free Consultation',
		href: 'https://api.leadconnectorhq.com/widget/bookings/book-a-call-with-parth-krishaweb',
		target: '_blank',
	},
	secondaryBtn: {
		text: 'Explore Case Studies',
		href: 'https://www.krishaweb.com/works/',
		target: '_self',
	},
	stats: [
		{
			icon: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2026/07/10133928/icon_trust.svg',
			alt: 'trust',
			title: '18+ Years',
			text: 'of Excellence',
		},
		{
			icon: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2026/07/10133923/icon_countries.svg',
			alt: 'countries',
			title: '42+',
			text: 'Countries Served',
		},
		{
			icon: 'https://d1hdtc0tbqeghx.cloudfront.net/wp-content/uploads/2026/07/10133925/icon_customers.svg',
			alt: 'customers',
			title: '1200+',
			text: 'Clients Worldwide',
		},
	] as BannerStat[],
	image: {
		src: '/banner-main.webp',
		alt: 'Homepage Hero Banner - White',
		width: 2560,
		height: 1707,
	},
};
