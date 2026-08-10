import { useState, useEffect, useCallback } from 'react';
import { VideoItem, VideoApiResponse } from '../types/video';
import { fetchVideos, FetchVideosParams, triggerSync } from '../services/videoApi';

interface UseVideosReturn {
  videos: VideoItem[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  totalPages: number;
  lastUpdated: string;
  hasMore: boolean;
  refetch: () => Promise<void>;
  loadMore: () => Promise<void>;
  triggerManualSync: () => Promise<void>;
}

export function useVideos(initialParams: FetchVideosParams = {}): UseVideosReturn {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(initialParams.page || 1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const category = initialParams.category || 'ALL';
  const search = initialParams.search || '';
  const sort = initialParams.sort || 'newest';
  const limit = initialParams.limit || 12;

  const loadData = useCallback(
    async (isPageAppend = false) => {
      setLoading(true);
      setError(null);
      try {
        const targetPage = isPageAppend ? page + 1 : 1;
        const res: VideoApiResponse = await fetchVideos({
          page: targetPage,
          limit,
          category,
          search,
          sort,
        });

        if (res.success) {
          if (isPageAppend) {
            setVideos((prev) => [...prev, ...res.data]);
            setPage(targetPage);
          } else {
            setVideos(res.data);
            setPage(1);
          }
          setTotal(res.total);
          setTotalPages(res.totalPages);
          setLastUpdated(res.lastUpdated);
        } else {
          setError('Failed to load portfolio database');
        }
      } catch (err: any) {
        console.error('Error in useVideos hook:', err);
        setError(err.message || 'Error connecting to video API endpoint');
      } finally {
        setLoading(false);
      }
    },
    [category, search, sort, limit, page]
  );

  useEffect(() => {
    loadData(false);
  }, [category, search, sort, limit]);

  const loadMore = async () => {
    if (page < totalPages && !loading) {
      await loadData(true);
    }
  };

  const refetch = async () => {
    await loadData(false);
  };

  const triggerManualSync = async () => {
    try {
      setLoading(true);
      await triggerSync();
      await loadData(false);
    } catch (e) {
      console.error('Manual sync failed:', e);
    } finally {
      setLoading(false);
    }
  };

  return {
    videos,
    loading,
    error,
    total,
    page,
    totalPages,
    lastUpdated,
    hasMore: page < totalPages,
    refetch,
    loadMore,
    triggerManualSync,
  };
}
