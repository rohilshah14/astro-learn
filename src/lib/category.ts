
import { sanityConfig } from "./config";

export interface Category {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  description?: string;
}

export interface ParentCategory {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  description?: string;
  subcategories: Category[];
}

const CATEGORY_QUERY = `*[_type == "parentCategory"] | order(title asc) {
  _id,
  title,
  slug,
  description,

  "subcategories": *[
    _type == "category" &&
    parentCategory._ref == ^._id
  ] | order(title asc) {
    _id,
    title,
    slug,
    description
  }
}`;

const { projectId, dataset, apiVersion } = sanityConfig;

export async function getCategories(): Promise<ParentCategory[]> {
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(CATEGORY_QUERY)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Sanity fetch failed: ${response.status} ${response.statusText}`
    );
  }
  const data = await response.json();

  return Array.isArray(data.result) ? data.result : [];
}
