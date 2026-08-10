import { VideoApiResponse } from '../types/video';

export async function fetchWorksData(): Promise<VideoApiResponse> {
  const response = await fetch('/api/videos');
  if (!response.ok) {
    throw new Error(`Server returned status ${response.status}`);
  }
  return await response.json();
}
