import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, Pause, Volume2, VolumeX, Maximize, ChevronLeft, ChevronRight, X, 
  Eye, Film, PictureInPicture2
} from 'lucide-react';
import { VideoItem } from '../../types/video';

interface ModalPlayerProps {
  items: VideoItem[];
  selectedIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const ModalPlayer: React.FC<ModalPlayerProps> = ({
  items,
  selectedIndex,
  onClose,
  onNavigate,
}) => {
  if (selectedIndex === null || !items[selectedIndex]) return null;

  const item = items[selectedIndex];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  // Preserve body scroll position without resetting page scroll on close
  useEffect(() => {
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      window.scrollTo(0, scrollY);
    };
  }, []);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  }, [isPlaying]);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      if (val === 0) {
        videoRef.current.muted = true;
        setIsMuted(true);
      } else if (isMuted) {
        videoRef.current.muted = false;
        setIsMuted(false);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const togglePip = async () => {
    if (videoRef.current && document.pictureInPictureEnabled) {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await videoRef.current.requestPictureInPicture();
        }
      } catch (err) {
        console.warn('PiP failed:', err);
      }
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handlePrev = useCallback(() => {
    const prevIndex = (selectedIndex - 1 + items.length) % items.length;
    onNavigate(prevIndex);
  }, [selectedIndex, items.length, onNavigate]);

  const handleNext = useCallback(() => {
    const nextIndex = (selectedIndex + 1) % items.length;
    onNavigate(nextIndex);
  }, [selectedIndex, items.length, onNavigate]);

  // Keyboard Shortcuts (ESC, Left, Right, Space)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, handlePrev, handleNext, togglePlay]);

  // Mobile Touch Swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || touchStartY === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX;
    const diffY = e.changedTouches[0].clientY - touchStartY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    } else if (diffY > 100) {
      onClose();
    }
    setTouchStartX(null);
    setTouchStartY(null);
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-2 sm:p-6"
        onClick={onClose}
      >
        <motion.div
          ref={containerRef}
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-5xl max-h-[95vh] rounded-3xl bg-zinc-950 border border-white/20 shadow-2xl overflow-hidden flex flex-col lg:flex-row"
        >
          {/* Top Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 text-white/80 hover:text-white hover:bg-black/90 border border-white/20 transition-all cursor-pointer shadow-xl backdrop-blur-md"
            title="Close Player (ESC)"
          >
            <X size={20} />
          </button>

          {/* Left Column: Video Stage with Custom Controls Overlay */}
          <div className="relative w-full lg:w-[58%] aspect-[9/16] sm:aspect-video lg:aspect-auto bg-black flex items-center justify-center overflow-hidden group">
            <video
              ref={videoRef}
              src={item.video}
              autoPlay
              playsInline
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-full object-contain bg-black"
            />

            {/* Navigation Controls */}
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 text-white/90 hover:text-white hover:bg-black/80 border border-white/20 transition-all backdrop-blur-md cursor-pointer opacity-70 group-hover:opacity-100"
              title="Previous Video (←)"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 text-white/90 hover:text-white hover:bg-black/80 border border-white/20 transition-all backdrop-blur-md cursor-pointer opacity-70 group-hover:opacity-100"
              title="Next Video (→)"
            >
              <ChevronRight size={22} />
            </button>

            {/* Play/Pause Toggle Indicator */}
            <div 
              className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer"
              onClick={togglePlay}
            >
              {!isPlaying && (
                <div className="w-16 h-16 rounded-full bg-black/60 border border-white/30 backdrop-blur-md flex items-center justify-center text-amber-400 shadow-2xl animate-pulse">
                  <Play size={28} className="fill-current translate-x-0.5" />
                </div>
              )}
            </div>

            {/* Controls Bar Overlay */}
            <div className="absolute bottom-0 inset-x-0 z-20 p-4 bg-gradient-to-t from-black via-black/80 to-transparent space-y-2">
              {/* Seek Bar */}
              <div className="relative flex items-center group/scrubber">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-white/20 hover:h-2.5 rounded-lg appearance-none cursor-pointer accent-amber-400 transition-all"
                />
              </div>

              {/* Controls Row */}
              <div className="flex items-center justify-between text-white text-xs font-mono">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="p-1.5 hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} className="fill-current" />}
                  </button>

                  <div className="flex items-center gap-2 group/vol">
                    <button
                      onClick={toggleMute}
                      className="p-1.5 hover:text-amber-400 transition-colors cursor-pointer"
                    >
                      {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-400"
                    />
                  </div>

                  <span className="text-[11px] text-white/80 font-bold">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {document.pictureInPictureEnabled && (
                    <button
                      onClick={togglePip}
                      className="p-1.5 hover:text-amber-400 transition-colors cursor-pointer"
                      title="Picture in Picture"
                    >
                      <PictureInPicture2 size={18} />
                    </button>
                  )}

                  <button
                    onClick={toggleFullscreen}
                    className="p-1.5 hover:text-amber-400 transition-colors cursor-pointer"
                    title="Fullscreen"
                  >
                    <Maximize size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Portfolio Film Details */}
          <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto custom-scrollbar bg-zinc-950 text-white">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 pr-10">
                <span className="font-mono text-xs uppercase tracking-widest text-amber-400 font-extrabold flex items-center gap-2">
                  <Film size={14} />
                  {item.category || 'PRODUCTION'}
                </span>
                <span className="font-mono text-xs text-white/50 font-bold">
                  {selectedIndex + 1} / {items.length}
                </span>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-white leading-tight">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 text-xs font-mono text-amber-300 font-bold">
                  <span>Release: {new Date(item.createdAt).toLocaleDateString()}</span>
                  <span className="text-white/40">•</span>
                  <span className="text-emerald-400">4K HDR</span>
                </div>
              </div>

              {/* Overview */}
              <div className="space-y-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-white/50 font-bold">
                  Film Synopsis
                </h5>
                <p className="text-sm text-white/90 leading-relaxed font-normal bg-white/5 p-4 rounded-xl border border-white/10">
                  "{item.description}"
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 font-mono text-center">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 uppercase block">Views</span>
                  <span className="text-sm font-extrabold text-amber-400">{item.stats?.views || '15.4K'}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 uppercase block">Appreciations</span>
                  <span className="text-sm font-extrabold text-rose-400">{item.stats?.likes || '2.1K'}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 uppercase block">Shares</span>
                  <span className="text-sm font-extrabold text-sky-400">{item.stats?.shares || '420'}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-white/50 font-bold">
                  Production Tags
                </h5>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-3 py-1 rounded-lg bg-amber-400/10 text-amber-300 border border-amber-400/20 font-semibold"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Nav Footer */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-3">
              <button
                onClick={handlePrev}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/15"
              >
                <ChevronLeft size={16} />
                <span>Previous Film</span>
              </button>

              <button
                onClick={handleNext}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/15"
              >
                <span>Next Film</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
