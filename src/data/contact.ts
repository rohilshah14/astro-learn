export interface ContactStat {
	value: string;
	label: string;
}

export const contactData = {
	left: {
		title: 'Turn AI Into Business Output',
		subtitle:
			'Tell us what you are trying to build, fix, or grow. We will show you where AI and engineering can move your business, and give you an honest plan to get there.',
		stats: [
			{ value: '18+', label: 'Years of Experience' },
			{ value: '2400+', label: 'Projects Delivered' },
			{ value: '1200+', label: 'Happy Customers' },
			{ value: '132+', label: 'Team Strength' },
			{ value: '42+', label: 'Countries We Serve' },
			{ value: '24+', label: 'Partners' },
		] as ContactStat[],
		badges: ['Google Partner', 'shopify plus', 'CMMI 3', 'ISO'],
		nextStepsTitle: 'Next Steps',
		nextStepsText: "Tell us what you're building; we'll reply in a few hours.",
	},
	right: {
		title: 'Scale with KrishaWeb',
		referralOptions: [
			'Google / Search engine',
			'ChatGPT or other AI assistant',
			'Social media',
			'Referral from a friend or colleague',
			'Clutch, DesignRush, or a Review site',
			'Other',
		],
		submitText: 'Send Message',
	},
};
