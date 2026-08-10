import { VideoItem, VideoApiResponse } from '../types/video';

export interface FetchVideosParams {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  sort?: 'newest' | 'popular';
}

export async function fetchVideos(params: FetchVideosParams = {}): Promise<VideoApiResponse> {
  const query = new URLSearchParams();
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());
  if (params.category && params.category !== 'ALL') query.append('category', params.category);
  if (params.search) query.append('search', params.search);
  if (params.sort) query.append('sort', params.sort);

  const url = `/api/videos?${query.toString()}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch videos (HTTP status ${response.status})`);
  }

  const data: VideoApiResponse = await response.json();
  return data;
}

export async function fetchLatestVideos(): Promise<VideoItem[]> {
  const response = await fetch('/api/videos/latest', {
    method: 'GET',
    headers: { 'Accept': 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch latest videos (HTTP status ${response.status})`);
  }

  const json = await response.json();
  return json.data || [];
}

export async function fetchVideoById(id: string): Promise<VideoItem | null> {
  const response = await fetch(`/api/videos/${id}`, {
    method: 'GET',
    headers: { 'Accept': 'application/json' },
  });

  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error(`Failed to fetch video ${id}`);
  }

  const json = await response.json();
  return json.data || null;
}

export async function triggerSync(): Promise<{ success: boolean; message: string }> {
  const response = await fetch('/api/videos/sync', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new Error('Sync trigger failed');
  }

  return await response.json();
}
