import React, { useEffect, useRef, useState } from 'react';

const VIDEO_SRC = 'https://raw.githubusercontent.com/darane148/video-/main/3D_stylized_animated_movie_sequence_202608030950.mp4';

export const ScrollVideo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isLoaded, setIsLoaded] = useState(false);

  const smoothedProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const bitmapsRef = useRef<ImageBitmap[]>([]);
  const durationRef = useRef(0);
  const lastDrawnFrameIndexRef = useRef<number>(-1);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const totalFramesCount = isMobile ? 35 : 70; // Optimized frame count for fast loading and silky scrolling

  // Helper to calculate target scroll progress (0 to 1) based on section boundaries
  const sectionIds = ['landing', 'about', 'resume', 'upcoming', 'contact'];
  const sectionTargetProgresses = [0.0, 0.25, 0.55, 0.80, 1.0];

  const updateTargetProgress = () => {
    const sectionElements = sectionIds.map((id) => document.getElementById(id));
    const scrollContainer = document.getElementById('main-scroll-container');
    const scrollY = scrollContainer ? scrollContainer.scrollTop : (window.scrollY || window.pageYOffset);
    
    // Fallback if elements are not mounted yet or unavailable
    if (!sectionElements[0] || !sectionElements[1]) {
      const docHeight = scrollContainer ? scrollContainer.scrollHeight : Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      const winHeight = window.innerHeight;
      const maxScroll = docHeight - winHeight;
      targetProgressRef.current = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
      return;
    }

    const viewportHeight = window.innerHeight;
    // Calculate progress based on which section index is active in the scroll snap container
    if (scrollContainer) {
      const index = Math.min(
        Math.max(0, Math.round(scrollY / viewportHeight)),
        sectionTargetProgresses.length - 1
      );
      targetProgressRef.current = sectionTargetProgresses[index];
      return;
    }

    const focusPoint = scrollY + viewportHeight * 0.45;

    // Calculate absolute section positions
    const positions = sectionElements.map((el) => {
      if (!el) return { top: 0, bottom: 0, height: 0 };
      const rect = el.getBoundingClientRect();
      const top = rect.top + scrollY;
      const height = rect.height;
      return { top, bottom: top + height, height };
    });

    // Check section ranges: hold frame completely steady across the entire section (including Time Matrix)
    for (let i = 0; i < positions.length; i++) {
      const pos = positions[i];
      const targetP = sectionTargetProgresses[i];

      // While scrolling anywhere inside section i (from top to bottom past Time Matrix), lock frame!
      if (focusPoint >= pos.top && focusPoint <= pos.bottom) {
        targetProgressRef.current = targetP;
        return;
      }

      // Transition frame ONLY in the gap/spacer between section i's bottom and section i+1's top
      if (i < positions.length - 1) {
        const nextPos = positions[i + 1];
        const nextTargetP = sectionTargetProgresses[i + 1];

        if (focusPoint > pos.bottom && focusPoint < nextPos.top) {
          const ratio = (focusPoint - pos.bottom) / (nextPos.top - pos.bottom || 1);
          const smoothRatio = ratio * ratio * (3 - 2 * ratio);
          targetProgressRef.current = targetP + (nextTargetP - targetP) * smoothRatio;
          return;
        }
      }
    }

    // Edge bounds
    if (focusPoint < positions[0].top) {
      targetProgressRef.current = 0;
    } else if (focusPoint > positions[positions.length - 1].bottom) {
      targetProgressRef.current = 1;
    }
  };

  // Resize canvas according to window dimensions and device pixel ratio for maximum sharpness
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  };

  // Draw any source (ImageBitmap, HTMLVideoElement, or HTMLCanvasElement) using exact object-cover math
  const drawSourceOnCanvas = (source: ImageBitmap | HTMLVideoElement | HTMLCanvasElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sourceWidth = (source as HTMLVideoElement).videoWidth || source.width || 1920;
    const sourceHeight = (source as HTMLVideoElement).videoHeight || source.height || 1080;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // High quality scaling settings to prevent any blur or pixelation
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // object-cover math
    const scale = Math.max(canvasWidth / sourceWidth, canvasHeight / sourceHeight);
    const drawWidth = sourceWidth * scale;
    const drawHeight = sourceHeight * scale;
    const dx = (canvasWidth - drawWidth) / 2;
    const dy = (canvasHeight - drawHeight) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(source, dx, dy, drawWidth, drawHeight);
  };

  // Pre-render high-definition ImageBitmaps offscreen
  useEffect(() => {
    let isCancelled = false;

    const extractFrames = async () => {
      const offscreenVideo = document.createElement('video');
      offscreenVideo.crossOrigin = 'anonymous';
      offscreenVideo.src = VIDEO_SRC;
      offscreenVideo.muted = true;
      offscreenVideo.playsInline = true;
      offscreenVideo.preload = 'auto';

      await new Promise<void>((resolve) => {
        offscreenVideo.onloadedmetadata = () => resolve();
        offscreenVideo.onerror = () => resolve();
      });

      if (isCancelled || !offscreenVideo.duration) return;
      durationRef.current = offscreenVideo.duration;

      const vWidth = offscreenVideo.videoWidth || 1920;
      const vHeight = offscreenVideo.videoHeight || 1080;

      // Maintain crisp 1080p high resolution
      const targetWidth = Math.min(1920, vWidth);
      const targetHeight = Math.round((vHeight / vWidth) * targetWidth);

      const loadedBitmaps: ImageBitmap[] = [];

      for (let i = 0; i < totalFramesCount; i++) {
        if (isCancelled) return;
        const time = (i / (totalFramesCount - 1)) * Math.max(0, offscreenVideo.duration - 0.05);
        offscreenVideo.currentTime = time;

        await new Promise<void>((resolve) => {
          const onSeeked = () => {
            offscreenVideo.removeEventListener('seeked', onSeeked);
            resolve();
          };
          offscreenVideo.addEventListener('seeked', onSeeked);
        });

        if (isCancelled) return;

        try {
          if ('createImageBitmap' in window) {
            const bitmap = await createImageBitmap(offscreenVideo, {
              resizeWidth: targetWidth,
              resizeHeight: targetHeight,
              resizeQuality: 'high',
            });
            if (!isCancelled) {
              loadedBitmaps.push(bitmap);
              bitmapsRef.current = [...loadedBitmaps];
              if (!isLoaded && loadedBitmaps.length > 5) {
                setIsLoaded(true);
              }
            }
          } else {
            // Fallback for browsers without createImageBitmap
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = targetWidth;
            tempCanvas.height = targetHeight;
            const tempCtx = tempCanvas.getContext('2d');
            if (tempCtx) {
              tempCtx.drawImage(offscreenVideo, 0, 0, targetWidth, targetHeight);
            }
            const bitmap = await createImageBitmap(tempCanvas);
            if (!isCancelled) {
              loadedBitmaps.push(bitmap);
              bitmapsRef.current = [...loadedBitmaps];
              if (!isLoaded && loadedBitmaps.length > 5) {
                setIsLoaded(true);
              }
            }
          }
        } catch (e) {
          console.warn('Frame extraction error:', e);
        }
      }

      if (!isCancelled && loadedBitmaps.length > 0) {
        setIsLoaded(true);
      }
    };

    extractFrames();

    return () => {
      isCancelled = true;
      // Clean up ImageBitmaps on unmount
      bitmapsRef.current.forEach((bitmap) => bitmap.close && bitmap.close());
    };
  }, []);

  // Main scroll sync & continuous rAF render loop
  const currentFrameRef = useRef(0);

  useEffect(() => {
    resizeCanvas();
    updateTargetProgress();

    const handleScroll = () => {
      updateTargetProgress();
    };

    const handleResize = () => {
      resizeCanvas();
      updateTargetProgress();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const scrollContainer = document.getElementById('main-scroll-container');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    }
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;

    const renderLoop = () => {
      const target = targetProgressRef.current;
      const bitmaps = bitmapsRef.current;

      if (bitmaps.length > 0) {
        // Target frame index based on target scroll position
        const maxIndex = bitmaps.length - 1;
        const targetFrame = target * maxIndex;
        const diff = targetFrame - currentFrameRef.current;

        if (Math.abs(diff) > 0.05) {
          // Proportional step capped to max 1.5 frames per render tick for responsive transitions
          const step = Math.sign(diff) * Math.min(Math.abs(diff * 0.25), 1.5);
          currentFrameRef.current += step;
        } else {
          currentFrameRef.current = targetFrame;
        }

        const frameIndex = Math.min(
          Math.max(0, Math.round(currentFrameRef.current)),
          maxIndex
        );

        if (frameIndex !== lastDrawnFrameIndexRef.current) {
          const bitmap = bitmaps[frameIndex];
          if (bitmap) {
            drawSourceOnCanvas(bitmap);
            lastDrawnFrameIndexRef.current = frameIndex;
          }
        }
      } else if (videoRef.current) {
        // Direct video sync before bitmap cache is populated
        const smoothed = smoothedProgressRef.current + (target - smoothedProgressRef.current) * 0.15;
        smoothedProgressRef.current = smoothed;

        const video = videoRef.current;
        if (durationRef.current > 0) {
          const targetTime = smoothed * Math.max(0, durationRef.current - 0.05);
          if (Math.abs(video.currentTime - targetTime) > 0.03) {
            video.currentTime = targetTime;
          }
        }
        if (video.readyState >= 2) {
          drawSourceOnCanvas(video);
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 bg-[#0a0a0a] overflow-hidden pointer-events-none select-none"
    >
      {/* Hidden background video element used for initial sync */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        className="hidden"
        onLoadedMetadata={(e) => {
          durationRef.current = e.currentTarget.duration;
        }}
      />

      {/* Single, non-flickering, crystal-clear background canvas */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
          isLoaded || bitmapsRef.current.length > 0 ? 'opacity-100' : 'opacity-90'
        }`}
      />

      {/* Clean cinematic subtle vignette & warm ambient background tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/75 via-[#0a0a0a]/40 to-[#0a0a0a]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
    </div>
  );
};
