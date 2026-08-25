import React, { useState } from 'react';
import { ChevronRight, Play, X, Clapperboard, Compass, Sparkles, Film, Award, BookOpen } from 'lucide-react';
import { Reveal } from './Reveal';

interface SectionTwoProps {
  onOpenConsultation?: () => void;
}

export const SectionTwo: React.FC<SectionTwoProps> = ({ onOpenConsultation }) => {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <>
      <div className="relative z-10 w-full pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-12 px-4 sm:px-8 md:px-12 flex flex-col justify-between max-w-7xl mx-auto min-h-screen">
        {/* Top row */}
        <div className="flex flex-col gap-3.5 sm:gap-8 sm:flex-row sm:items-start sm:justify-between w-full">
          {/* Left - Glass Badge */}
          <Reveal delay={120}>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/30 glass-badge px-2.5 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.15em] text-white">
              <Compass size={11} className="text-amber-300" />
              <span>About &amp; Journey</span>
            </div>
          </Reveal>

          {/* Right - Copy */}
          <Reveal delay={220}>
            <p className="max-w-sm text-xs sm:text-xl leading-relaxed text-white drop-shadow-md sm:text-right font-light italic">
              "A director doesn't just record reality; they construct a heightened universe where every shot carries intention."
            </p>
          </Reveal>
        </div>

        {/* Bottom area */}
        <div className="flex-1 justify-end flex flex-col gap-6 sm:gap-12 md:flex-row md:items-end md:justify-between md:gap-16 mt-6 sm:mt-8 w-full">
          {/* Left Column */}
          <div className="max-w-xl flex flex-col items-start">
            <Reveal delay={180}>
              <h2 className="text-2xl sm:text-5xl lg:text-7xl font-normal leading-[1.1] sm:leading-[1.05] tracking-tight text-white drop-shadow-lg">
                About Darane's
                <br />
                Journey.
              </h2>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-3 sm:mt-6 max-w-md text-xs sm:text-base text-white/80 drop-shadow-md leading-relaxed">
                Driven by video editing, scriptwriting, a research-oriented mindset, and an appetite for travel and rapid learning—Darane ultimately sees cinema and film direction as his ultimate passion and lifelong calling.
              </p>
            </Reveal>

            <Reveal delay={420}>
              <div className="mt-4 sm:mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => setShowDemo(true)}
                  className="rounded-full bg-white px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-medium text-black hover:bg-white/85 flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-lg active:scale-95"
                >
                  <Play size={13} fill="black" />
                  <span>Watch Pre-vis Reel</span>
                  <ChevronRight size={13} />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right - Frosted Scrollable Journey Story Panel */}
          <Reveal delay={300}>
            <div className="w-full max-w-lg rounded-2xl sm:rounded-3xl glass-panel p-4 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col h-[320px] sm:h-[400px] border border-white/20 bg-black/40 backdrop-blur-md">
              {/* Header */}
              <div className="pb-2.5 sm:pb-3 border-b border-white/15 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-amber-300 font-extrabold flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Sparkles size={13} className="text-amber-400" />
                  <span># My Journey</span>
                </div>
                <span className="text-[9px] sm:text-[10px] text-white/50 font-normal lowercase tracking-normal">
                  scroll to read ↓
                </span>
              </div>

              {/* Scrollable Story Text */}
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pt-3 sm:pt-4 space-y-3 sm:space-y-4 text-xs sm:text-sm text-white/85 leading-relaxed font-sans">
                <p className="font-semibold text-white/90">
                  My journey into filmmaking didn't begin behind a camera—it began with a question.
                </p>

                <p>
                  After watching a movie one day, I found myself thinking beyond the story on screen. Instead of simply enjoying the film, I kept asking why certain scenes were written, framed, and directed the way they were. Those questions turned into long discussions with my friends, where we analyzed films, explored different storytelling possibilities, and shared our perspectives.
                </p>

                <div className="pl-3.5 border-l-2 border-amber-400/80 bg-white/5 p-3 rounded-r-xl italic text-amber-200/90 space-y-1">
                  <p className="text-[11px] font-mono not-italic uppercase tracking-wider text-amber-400 font-bold">
                    The Catalyst
                  </p>
                  <p>
                    During one of those conversations, a school staff member who joined us listened to my narration and said something that changed my life:
                  </p>
                  <p className="font-bold not-italic text-white text-sm pt-0.5">
                    "You have a natural way of telling stories. One day, you'll become a good director."
                  </p>
                </div>

                <p>
                  That single sentence inspired me to explore storytelling seriously. I began narrating real-life experiences, studying why some stories connected with people while others didn't, and learning the craft through books like <strong className="text-amber-300 font-semibold">Storyworthy</strong> and the fundamentals of the <strong className="text-amber-300 font-semibold">Three-Act Structure</strong>. Slowly, storytelling became more than an interest—it became my passion.
                </p>

                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-amber-400/20 text-amber-300 shrink-0">
                    <Award size={18} />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-xs mb-0.5">District Winner — Kalai Thiruvizha 🏆</h5>
                    <p className="text-xs text-white/80 leading-relaxed font-mono">
                      Competed against 31 participants in Tamil Nadu Government's competition and won <strong className="text-amber-300">First Place</strong>, proving my storytelling capability.
                    </p>
                  </div>
                </div>

                <p>
                  After school, I wanted to pursue <strong className="text-white">Visual Communication</strong>, but my family encouraged me to study <strong className="text-white">B.E. Cyber Security</strong> for career stability. While completing my engineering degree, I also developed an interest in technology, programming, and creative problem-solving. However, my passion for cinema never faded.
                </p>

                {/* Tamil Life Quote Callout */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-rose-500/15 to-purple-500/20 border border-amber-400/50 text-amber-100 space-y-2 shadow-lg">
                  <p className="text-xs sm:text-sm font-extrabold text-amber-300 italic tracking-wide">
                    "ஓடை தடம் மாறினாலும் சேரும் இடத்தைத்தான் சேரும்."
                  </p>
                  <p className="text-xs font-mono text-white/95 leading-relaxed">
                    <span className="text-amber-300 font-bold">Odai thadam maralam, anal serum idathai thaan serum.</span>
                  </p>
                  <p className="text-xs text-white/85 leading-relaxed">
                    A stream may change its path along the way, but it will always reach its true destination. Cyber security was a temporary detour, but <strong className="text-amber-300 font-bold underline decoration-amber-400/60">Filmmaking is my life</strong> and my ultimate destination.
                  </p>
                </div>

                <p>
                  A turning point came during my third year of college when I realized that true success comes from doing work that brings genuine happiness. That realization gave me the courage to pursue filmmaking while continuing my education.
                </p>

                <p>
                  Soon after, I joined a digital marketing company as a <strong className="text-amber-300 font-semibold">Content Writer</strong>, where I learned marketing strategy, consumer psychology, branding, and advertising. My dedication led to promotions as <strong className="text-amber-300 font-semibold">Shoot Coordinator</strong> and eventually <strong className="text-amber-300 font-semibold">Advertisement Director</strong>, allowing me to lead projects from concept development and scriptwriting to production and post-production.
                </p>

                <p>
                  Today, I continue balancing my engineering education with my professional career, supported by a college that has encouraged me to pursue my passion alongside my academics. Every advertisement I direct, every story I write, and every project I create brings me one step closer to my ultimate goal.
                </p>

                <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-900/50 via-zinc-900 to-amber-950/40 border border-amber-400/40 text-white space-y-1.5 shadow-lg">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-300 font-bold">
                    <Film size={14} className="text-amber-400" />
                    <span>My Life & Purpose</span>
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed font-normal">
                    Filmmaking is no longer just a profession—it is my life. It is the core purpose that drives me to learn, create, and grow every single day. My vision is to become a feature film director who tells meaningful stories, creates lasting emotions, and leaves a memorable impact through cinema.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Interactive Reel Player Modal */}
      {showDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl transition-all duration-300">
          <div className="relative w-full max-w-3xl rounded-2xl glass-panel p-6 shadow-2xl">
            <button
              onClick={() => setShowDemo(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10 z-10"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <Play size={18} className="text-white" fill="white" />
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-white/60">
                Darane — Cinematic 3D Sequence & Pre-vis Teaser
              </span>
            </div>

            <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center">
              <video
                src="https://raw.githubusercontent.com/darane148/video-/main/3D_stylized_animated_movie_sequence_202608030950.mp4"
                autoPlay
                controls
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-mono text-white/60">
              <span>DIRECTOR PRE-VISUALIZATION SEQUENCE</span>
              <span>1080p 60FPS CINEMATIC RENDER</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

