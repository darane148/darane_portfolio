export interface WorkItem {
  id: string;
  title: string;
  category: string;
  description: string;
  role: string;
  duration: string;
  resolution: string;
  videoUrl: string;
  previewUrl: string;
  thumbnailUrl: string;
  blurDataUrl?: string;
  tags: string[];
  stats: {
    views: string;
    likes: string;
    shares: string;
  };
  publishedAt: string;
  gradientTheme?: string;
}

export interface WorksApiResponse {
  success: boolean;
  total: number;
  lastUpdated: string;
  syncStatus: 'active' | 'synced' | 'cached';
  data: WorkItem[];
}
