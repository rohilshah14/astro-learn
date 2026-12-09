import { sanityConfig } from './config';

export interface AuthorData {
	_id: string;
	name: string;
	slug: string;
	role?: string;
	bio?: string;
	image?: string;
}

const AUTHOR_QUERY = `*[_type == "author"] | order(name asc) {
	_id,
	name,
	"slug": coalesce(slug.current, _id),
	role,
	bio,
	"image": image.asset->url
}`;

const { projectId, dataset, apiVersion } = sanityConfig;

export async function getAuthors(): Promise<AuthorData[]> {
	const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(AUTHOR_QUERY)}`;
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Sanity author fetch failed: ${response.status}`);
	}
	const data = await response.json();
	return Array.isArray(data.result) ? data.result : [];
}
