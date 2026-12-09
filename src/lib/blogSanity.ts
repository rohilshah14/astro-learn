
import { sanityConfig } from "./config";

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  publishedAt: string;
  image?: string;
  imageAlt?: string;

  category: {
    _id: string;
    title: string;
    slug: {
      current: string;
    };
  } | null;

  author: {
    _id: string;
    name: string;
    slug: {
      current: string;
    };
  } | null;
}

const BLOG_LIST_QUERY = `*[_type == "blog"] | order(coalesce(publishedAt, _createdAt) desc) {
  _id,
  title,
  "slug": coalesce(slug.current, _id),
  description,
  "publishedAt": coalesce(publishedAt, _createdAt),
  "image": coverImage.asset->url,
  "imageAlt": coalesce(coverImage.alt, title),

  "category": category-> {
    _id,
    title,
    slug
  },

  "author": author-> {
    _id,
    name,
    slug
  }
}`;

const { projectId, dataset, apiVersion } = sanityConfig;

export async function getBlogPosts(): Promise<BlogPost[]> {
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(BLOG_LIST_QUERY)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Sanity fetch failed: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();

  return Array.isArray(data.result) ? data.result : [];
}
