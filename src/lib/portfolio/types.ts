export interface PortfolioProject {
  title: string;
  category: string;
  description: string;
  image: string;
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
