export interface PortfolioProject {
  title: string;
  category: string;
  description: string;
  image?: string;
  technologies: string[];
  liveUrl: string;
}

const privateKey = import.meta.env.GOOGLE_PRIVATE_KEY
  ?.trim()
  .replace(/^["']|["']$/g, "")
  .replace(/\\n/g, "\n");

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  if (!privateKey) {
    return [];
  }

  return [];
}
