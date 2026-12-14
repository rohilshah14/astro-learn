export const ALLOWED_CATEGORIES = [
  "Web Development",
  "Software Development",
  "E-commerce Development",
  "Dashboard Development",
  "Mobile App Development",
  "UI/UX Design",
  "Other",
] as const;

export type PortfolioCategory = (typeof ALLOWED_CATEGORIES)[number];

export interface PortfolioProject {
  title: string;
  category: PortfolioCategory;
  description: string;
  image: string | null;
  technologies: string[];
  liveUrl: string | null;
}

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string | null;
  size?: string | null;
}

export interface ImageInventoryItem {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string | null;
  size?: string | null;
}
