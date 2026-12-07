export interface TechTool {
	name: string;
	short: string;
	color: string;
}

export interface TechCategory {
	id: string;
	label: string;
	tools: TechTool[];
}

export const techStackHeader = {
	title: 'AI Platforms and Engineering Tools We Trust',
	subtitle:
		'Every AI project we deliver runs on a proven combination of foundation models, engineering frameworks, and integration infrastructure. We do not default to one provider or one stack. We pick the right tools for the problem, then build around them.',
};

export const techStackCategories: TechCategory[] = [
	{
		id: 'ai',
		label: 'AI',
		tools: [
			{ name: 'Open AI', short: 'AI', color: '#10a37f' },
			{ name: 'Gemini', short: 'G', color: '#4285f4' },
			{ name: 'Claude AI', short: 'C', color: '#d97757' },
			{ name: 'Codex', short: 'CX', color: '#111827' },
			{ name: 'GoHighLevel', short: 'GHL', color: '#2563eb' },
			{ name: 'GoogleAIStudio', short: 'GS', color: '#1d4ed8' },
			{ name: 'Heygen AI', short: 'HG', color: '#7c3aed' },
			{ name: 'Langchain', short: 'LC', color: '#0f3d3e' },
			{ name: 'Langflow', short: 'LF', color: '#db2777' },
			{ name: 'LLama', short: 'LM', color: '#0284c7' },
			{ name: 'Make', short: 'MK', color: '#6d28d9' },
			{ name: 'Perplexity', short: 'PX', color: '#0891b2' },
			{ name: 'Tensor Flow', short: 'TF', color: '#ea580c' },
			{ name: 'Zapier', short: 'ZP', color: '#ff4f00' },
			{ name: 'Antigravity', short: 'AG', color: '#2563eb' },
			{ name: 'Appify', short: 'AP', color: '#0ea5e9' },
			{ name: 'Bolt', short: 'b', color: '#000000' },
			{ name: 'ElevenLabs', short: 'II', color: '#111827' },
			{ name: 'Lovable', short: 'LV', color: '#ec4899' },
			{ name: 'n8n', short: 'n8n', color: '#ea4b71' },
		],
	},
	{
		id: 'frontend',
		label: 'Front End',
		tools: [
			{ name: 'React', short: 'R', color: '#0284c7' },
			{ name: 'Next.js', short: 'N', color: '#000000' },
			{ name: 'Astro', short: 'A', color: '#ff5d01' },
			{ name: 'Vue.js', short: 'V', color: '#10b981' },
			{ name: 'TypeScript', short: 'TS', color: '#2563eb' },
			{ name: 'Tailwind CSS', short: 'TW', color: '#06b6d4' },
		],
	},
	{
		id: 'backend',
		label: 'Back End',
		tools: [
			{ name: 'Node.js', short: 'NJ', color: '#16a34a' },
			{ name: 'Python', short: 'PY', color: '#2563eb' },
			{ name: 'PHP', short: 'PHP', color: '#4f46e5' },
			{ name: 'Laravel', short: 'LV', color: '#dc2626' },
			{ name: 'GraphQL', short: 'GQ', color: '#db2777' },
		],
	},
	{
		id: 'cms',
		label: 'CMS',
		tools: [
			{ name: 'WordPress', short: 'WP', color: '#2563eb' },
			{ name: 'Gutenberg', short: 'GB', color: '#111827' },
			{ name: 'Webflow', short: 'WF', color: '#1d4ed8' },
			{ name: 'Strapi', short: 'ST', color: '#4f46e5' },
		],
	},
	{
		id: 'ecommerce',
		label: 'eCommerce',
		tools: [
			{ name: 'Shopify Plus', short: 'SP', color: '#16a34a' },
			{ name: 'WooCommerce', short: 'WC', color: '#7c3aed' },
			{ name: 'Magento', short: 'MG', color: '#ea580c' },
			{ name: 'Stripe', short: 'ST', color: '#4f46e5' },
		],
	},
	{
		id: 'cloud',
		label: 'Cloud',
		tools: [
			{ name: 'AWS', short: 'AWS', color: '#ea580c' },
			{ name: 'Google Cloud', short: 'GCP', color: '#2563eb' },
			{ name: 'Cloudflare', short: 'CF', color: '#f97316' },
			{ name: 'Vercel', short: 'VC', color: '#000000' },
		],
	},
	{
		id: 'platforms',
		label: 'Platforms',
		tools: [
			{ name: 'HubSpot', short: 'HS', color: '#ea580c' },
			{ name: 'Salesforce', short: 'SF', color: '#0284c7' },
			{ name: 'Docker', short: 'DK', color: '#0ea5e9' },
			{ name: 'GitHub', short: 'GH', color: '#111827' },
		],
	},
];
