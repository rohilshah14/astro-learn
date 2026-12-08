export interface BlogPost {
	_id: string;
	title: string;
	slug: string;
	description: string;
	publishedAt: string;
	image: string;
	imageAlt: string;
}

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET;
const apiVersion = '2024-01-01';

const BLOG_LIST_QUERY = `*[_type == "blog"] | order(_createdAt desc) {
	_id,
	title,
	"slug": coalesce(slug.current, _id),
	description,
	"publishedAt": coalesce(publishedAt, _createdAt),
	"image": coverImage.asset->url,
	"imageAlt": coalesce(coverImage.alt, title)
}`;

export async function getBlogPosts(): Promise<BlogPost[]> {
	const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(BLOG_LIST_QUERY)}`;
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Sanity fetch failed: ${response.status} ${response.statusText}`);
	}
	const data = await response.json();
	return Array.isArray(data.result) ? data.result : [];
}
