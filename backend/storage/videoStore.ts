import fs from 'fs';
import path from 'path';
import { VideoItem } from '../../src/types/video';

const DATA_FILE_PATH = path.join(process.cwd(), 'data', 'videos.json');

const DEFAULT_VIDEOS: VideoItem[] = [
  {
    id: "reel-01",
    title: "Commercial Ad Direction & Shoot Execution 🎬",
    description: "Directing high-conversion commercial ad films with cinematic camera movement, visual pacing, and brand storytelling at Twinkle Media Ad Agency. Check out full reshares on @daraneshiva_creator.",
    thumbnail: "https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?q=80&w=800&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-cameraman-filming-with-a-camera-41553-large.mp4",
    duration: "0:45",
    createdAt: "2026-08-01T10:00:00.000Z",
    updatedAt: "2026-08-04T21:30:00.000Z",
    aspectRatio: "9:16",
    slug: "commercial-ad-direction-shoot-execution",
    tags: ["AD_DIRECTION", "COMMERCIAL_FILM", "TWINKLE_MEDIA", "RESHARES"],
    category: "Commercial Ads",
    stats: { views: "15.4K+", likes: "1.8K+", shares: "420+" }
  },
  {
    id: "reel-02",
    title: "Creative Content Writing & Shoot Coordination 📹",
    description: "From script concepts to on-set shoot coordination for viral short-form brand campaigns and creative promotional videos. Watch all reshares on @daraneshiva_creator.",
    thumbnail: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=800&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-videographer-taking-shots-in-a-studio-41551-large.mp4",
    duration: "0:50",
    createdAt: "2026-07-28T10:00:00.000Z",
    updatedAt: "2026-08-04T21:30:00.000Z",
    aspectRatio: "9:16",
    slug: "creative-content-writing-shoot-coordination",
    tags: ["CONTENT_WRITER", "SHOOT_COORDINATOR", "RESHARES"],
    category: "Commercial Ads",
    stats: { views: "28.9K+", likes: "3.4K+", shares: "890+" }
  },
  {
    id: "reel-03",
    title: "Sony A7S III Low-Light Cinematography & Framing 🎥",
    description: "Framing moody anamorphic visuals, handheld motion tracking, and high-dynamic range low-light cinematography. Direct reshares available on @daraneshiva_creator.",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-recording-a-movie-scene-41552-large.mp4",
    duration: "0:58",
    createdAt: "2026-07-20T10:00:00.000Z",
    updatedAt: "2026-08-04T21:30:00.000Z",
    aspectRatio: "9:16",
    slug: "sony-a7siii-low-light-cinematography",
    tags: ["SONY_A7SIII", "CINEMATOGRAPHY", "COLOUR_GRADE"],
    category: "Cinematography",
    stats: { views: "42.1K+", likes: "5.1K+", shares: "1.2K+" }
  },
  {
    id: "reel-04",
    title: "DaVinci Resolve Studio Edit & SFX Sound Design ✂️",
    description: "Fine-tuned narrative editing, dialogue pacing, color grading, and layered atmospheric sound design in DaVinci Resolve Studio.",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smartphone-with-green-screen-41550-large.mp4",
    duration: "1:15",
    createdAt: "2026-07-15T10:00:00.000Z",
    updatedAt: "2026-08-04T21:30:00.000Z",
    aspectRatio: "9:16",
    slug: "davinci-resolve-studio-edit-sfx-sound-design",
    tags: ["DAVINCI_RESOLVE", "SOUND_DESIGN", "POST_PRODUCTION"],
    category: "Post-Production",
    stats: { views: "19.8K+", likes: "2.3K+", shares: "650+" }
  },
  {
    id: "reel-05",
    title: "AI Workflow Automation (n8n & OpenClaw) 🤖",
    description: "Demonstrating automated system pipelines, AI content workflows, and open-source integration tools for modern creators.",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-41554-large.mp4",
    duration: "0:42",
    createdAt: "2026-07-10T10:00:00.000Z",
    updatedAt: "2026-08-04T21:30:00.000Z",
    aspectRatio: "9:16",
    slug: "ai-workflow-automation-n8n-openclaw",
    tags: ["AI_AUTOMATION", "N8N", "OPENCLAW", "SYSTEMS"],
    category: "Tech & AI",
    stats: { views: "33.5K+", likes: "4.2K+", shares: "1.1K+" }
  },
  {
    id: "reel-06",
    title: "ONEGRID Cybercrime Feature Screenplay Worldbuilding 💻🔥",
    description: "Pre-vis visual worldbuilding teaser for ONEGRID feature screenplay fusing engineering, cybersecurity research, and directorial vision.",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    video: "https://assets.mixkit.co/videos/preview/mixkit-matrix-style-binary-code-animation-2717-large.mp4",
    duration: "1:05",
    createdAt: "2026-07-01T10:00:00.000Z",
    updatedAt: "2026-08-04T21:30:00.000Z",
    aspectRatio: "9:16",
    slug: "onegrid-cybercrime-feature-screenplay",
    tags: ["ONEGRID", "SCREENPLAY", "CYBERCRIME_THRILLER"],
    category: "Screenwriting",
    stats: { views: "50.2K+", likes: "6.9K+", shares: "1.8K+" }
  }
];

export interface VideoDatabase {
  lastUpdated: string;
  videos: VideoItem[];
}

// Ensure data directory and file exist
function ensureDatabaseExists(): VideoDatabase {
  try {
    const dir = path.dirname(DATA_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE_PATH)) {
      const initialDb: VideoDatabase = {
        lastUpdated: new Date().toISOString(),
        videos: DEFAULT_VIDEOS,
      };
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(initialDb, null, 2), 'utf-8');
      return initialDb;
    }
    const content = fs.readFileSync(DATA_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(content) as VideoDatabase;
    if (!parsed.videos || parsed.videos.length === 0) {
      parsed.videos = DEFAULT_VIDEOS;
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(parsed, null, 2), 'utf-8');
    }
    return parsed;
  } catch (error) {
    console.error('Error initializing video database:', error);
    return { lastUpdated: new Date().toISOString(), videos: [] };
  }
}

export function getStoredVideos(): VideoDatabase {
  return ensureDatabaseExists();
}

export function saveVideos(videos: VideoItem[]): VideoDatabase {
  try {
    const dir = path.dirname(DATA_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const updatedDb: VideoDatabase = {
      lastUpdated: new Date().toISOString(),
      videos,
    };
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(updatedDb, null, 2), 'utf-8');
    return updatedDb;
  } catch (error) {
    console.error('Error saving videos database:', error);
    return { lastUpdated: new Date().toISOString(), videos: [] };
  }
}

export function upsertVideos(newVideos: VideoItem[]): VideoDatabase {
  const db = ensureDatabaseExists();
  const existingMap = new Map<string, VideoItem>();

  for (const v of db.videos) {
    existingMap.set(v.id, v);
  }

  let updatedCount = 0;
  for (const newVid of newVideos) {
    if (!existingMap.has(newVid.id)) {
      existingMap.set(newVid.id, newVid);
      updatedCount++;
    } else {
      // Merge properties if needed
      const existing = existingMap.get(newVid.id)!;
      existingMap.set(newVid.id, {
        ...existing,
        ...newVid,
        updatedAt: new Date().toISOString(),
      });
    }
  }

  const mergedVideos = Array.from(existingMap.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return saveVideos(mergedVideos);
}
