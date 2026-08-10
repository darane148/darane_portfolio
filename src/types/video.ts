export interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  video: string;
  duration: string;
  createdAt: string;
  updatedAt: string;
  aspectRatio: string;
  slug: string;
  tags: string[];
  category: string;
  stats: {
    views: string;
    likes: string;
    shares: string;
  };
}

export interface VideoApiResponse {
  success: boolean;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  lastUpdated: string;
  data: VideoItem[];
}
