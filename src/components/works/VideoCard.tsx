import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Eye, Clock, Film, Maximize2 } from 'lucide-react';
import { VideoItem } from '../../types/video';

interface VideoCardProps {
  item: VideoItem;
  index: number;
  onSelect: (item: VideoItem, index: number) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ item, index, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Play muted video preview on hover
  useEffect(() => {
    let playPromise: Promise<void> | undefined;
    if (isHovered && videoRef.current) {
      videoRef.current.currentTime = 0;
      playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay was prevented or cancelled silently
        });
      }
    } else if (!isHovered && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isHovered]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1.0] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(item, index)}
      className="group relative cursor-pointer flex flex-col justify-between rounded-2xl overflow-hidden glass-card bg-zinc-950/80 border border-white/10 hover:border-amber-400/50 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10"
    >
      {/* Aspect Ratio Container */}
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-black/90">
        {/* Blur Placeholder */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-zinc-900 animate-pulse flex items-center justify-center">
            <Film className="w-8 h-8 text-white/20 animate-spin" />
          </div>
        )}

        {/* Optimized Lazy Thumbnail Image */}
        <img
          src={item.thumbnail}
          alt={item.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
            imageLoaded ? 'opacity-90 blur-0' : 'opacity-0 blur-md'
          } ${isHovered ? 'opacity-0' : 'opacity-90'}`}
        />

        {/* Hover Muted Video Preview */}
        <video
          ref={videoRef}
          src={item.video}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Top Badges (Category & Duration) */}
        <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-mono font-extrabold uppercase tracking-wider text-amber-300 shadow-lg">
            {item.category || 'COMMERCIAL'}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold text-white flex items-center gap-1 shadow-lg">
            <Clock size={11} className="text-amber-400" />
            {item.duration || '0:45'}
          </span>
        </div>

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Center Animated Play Icon on Hover */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <motion.div
            animate={{ scale: isHovered ? 1.15 : 0.95, opacity: isHovered ? 1 : 0.7 }}
            transition={{ duration: 0.2 }}
            className="w-12 h-12 rounded-full bg-amber-400/20 border border-amber-300/40 backdrop-blur-md flex items-center justify-center text-amber-300 shadow-2xl group-hover:bg-amber-400 group-hover:text-black transition-all duration-300"
          >
            <Play size={22} className="fill-current translate-x-0.5" />
          </motion.div>
        </div>

        {/* Bottom Details Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-4 z-10 space-y-2 text-white">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-amber-300/90 uppercase font-semibold tracking-wider">
              {item.category || 'COMMERCIAL'}
            </span>
            <span className="text-[10px] font-mono text-white/50">•</span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold">4K HDR</span>
          </div>

          <h4 className="text-base font-extrabold text-white leading-snug group-hover:text-amber-300 transition-colors line-clamp-2">
            {item.title}
          </h4>

          {/* Views & Action */}
          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[11px] font-mono text-white/70">
            <span className="flex items-center gap-1 font-bold text-white/80">
              <Eye size={12} className="text-amber-400" />
              {item.stats?.views || '15.4K'}
            </span>

            <span className="text-[10px] text-amber-200/90 font-mono font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              <span>View Film</span>
              <Maximize2 size={11} />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
