export interface TrustedBrandItem {
	name: string;
	color: string;
}

export const trustedBrandsData = {
	title: 'TRUSTED BY INDUSTRY LEADERS WORLDWIDE.',
	rows: [
		[
			{ name: 'World Health Organization', color: '#008dc9' },
			{ name: 'CERAGEM', color: '#c8102e' },
			{ name: 'EMAAR', color: '#1a1a1a' },
			{ name: 'TOSHIBA', color: '#e60012' },
			{ name: 'hp', color: '#0096d6' },
			{ name: 'Truecom', color: '#1e3a8a' },
			{ name: 'Panda Kitchen and Bath', color: '#dc2626' },
			{ name: 'AY & J SOLICITORS', color: '#1f2937' },
			{ name: 'Lubi', color: '#0ea5e9' },
			{ name: 'NEWS COSMOS', color: '#ea580c' },
			{ name: 'sid-us.org', color: '#15803d' },
			{ name: 'SCHAR', color: '#166534' },
			{ name: 'Duke University', color: '#003087' },
			{ name: 'PennState', color: '#041e42' },
			{ name: 'LSU', color: '#eab308' },
			{ name: 'NM State', color: '#8c1d40' },
		],
	] as TrustedBrandItem[][],
};
