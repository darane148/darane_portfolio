export interface ResearchSource {
  title: string;
  url?: string;
  note?: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Structured article HTML
  publishedAt: string; // ISO Date e.g. "2026-02-21"
  updatedAt: string; // ISO Date e.g. "2026-02-21"
  readingTime: string; // e.g. "4 min read"
  category: string; // e.g. "Personal Journey" | "Lessons From The Journey" | "Profile & Career"
  series?: 'Cinema Ennai Thedi Vandha Kadhai' | 'Lessons From The Journey' | 'Profile';
  partNumber?: number;
  prevSlug?: string;
  nextSlug?: string;
  tags: string[];
  featuredImage: string; // URL
  author: {
    name: string;
    role: string;
    image: string;
    sameAs: string[];
  };
  researchSources?: ResearchSource[];
  whatIAmStillLearning?: string[];
}

