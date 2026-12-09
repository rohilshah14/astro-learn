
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
    role?: string;
    bio?: string;
    image?: string;
    slug: {
      current: string;
    };
  } | null;

  content?: any[];
  faqs?: { question: string; answer: string }[];
  seoTitle?: string;
  seoDescription?: string;
}

const BLOG_LIST_QUERY = `*[_type == "blog"] | order(coalesce(publishedAt, _createdAt) desc) {
  _id,
  title,
  "slug": coalesce(slug.current, _id),
  description,
  content,
  faqs,
  seoTitle,
  seoDescription,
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
    role,
    bio,
    "image": image.asset->url,
    slug
  }
}`;

const { projectId, dataset, apiVersion } = sanityConfig;

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

export async function getBlogPosts(): Promise<BlogPost[]> {
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(BLOG_LIST_QUERY)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Sanity fetch failed: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();
  const posts: BlogPost[] = Array.isArray(data.result) ? data.result : [];

  return posts.map((post) => ({
    ...post,
    slug: !post.slug || post.slug === post._id ? slugify(post.title) : post.slug,
  }));
}
