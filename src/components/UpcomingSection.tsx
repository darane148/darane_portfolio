import React, { useState } from 'react';
import { FileText, Clock, CheckCircle2, ShieldAlert, Cpu, Lock, X, Sparkles, Terminal, ChevronRight, Eye } from 'lucide-react';
import { Reveal } from './Reveal';
import { playSubtleClick } from '../utils/audioUtils';

export const UpcomingSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = () => {
    playSubtleClick();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    playSubtleClick();
    setIsModalOpen(false);
  };

  return (
    <div className="relative z-10 w-full pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto min-h-screen flex flex-col justify-start">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between border-b border-white/15 pb-6 sm:pb-8 mb-6 sm:mb-12">
        <div>
          <Reveal delay={100}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 glass-badge px-3 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-white mb-2.5 sm:mb-4">
              <FileText size={12} className="text-amber-300" />
              <span>Screenplay &amp; Writing Log</span>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white drop-shadow-lg">
              Active Feature Project
            </h2>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <p className="max-w-md text-xs sm:text-base text-white/80 leading-relaxed drop-shadow-md">
            Directorial log tracking active feature screenplay development, story research, and cyber technical world-building.
          </p>
        </Reveal>
      </div>

      {/* Featured Single Script Card - ONEGRID */}
      <Reveal delay={150}>
        <div 
          onClick={handleCardClick}
          className="group relative rounded-2xl sm:rounded-3xl glass-card p-4 sm:p-10 transition-all duration-300 hover:border-amber-400/50 hover:bg-black/85 cursor-pointer shadow-2xl bg-black/80 backdrop-blur-md border border-white/25"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8">
            {/* Left Main Details */}
            <div className="space-y-3 sm:space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-white">
                <span className="text-white font-extrabold flex items-center gap-1.5">
                  <Terminal size={12} className="text-emerald-400" />
                  PROJECT 01
                </span>
                <span className="text-white/30">/</span>
                <span className="text-white font-extrabold">
                  CYBERCRIME SCREENPLAY
                </span>
                <span className="text-white/30">/</span>
                <span className="flex items-center gap-1 text-white font-extrabold">
                  <Clock size={12} className="text-amber-300" />
                  50% DRAFT
                </span>
              </div>

              <div className="flex items-center gap-3 pt-0.5 sm:pt-1">
                <h3 className="text-2xl sm:text-5xl font-extrabold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                  ONEGRID
                </h3>
                <span className="px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-mono tracking-widest uppercase bg-white/10 text-white font-extrabold border border-white/25">
                  50% IN PROGRESS
                </span>
              </div>

              <p className="text-xs sm:text-lg text-white/90 font-normal sm:font-medium leading-relaxed">
                A grand, high-concept cybercrime thriller screenplay fusing authentic engineering experiences, daily digital realities, deep story research, and technical cybersecurity expertise with cinematic directorial vision.
              </p>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 sm:pt-2">
                <div className="text-[11px] sm:text-xs font-mono text-white font-bold flex items-center gap-1.5 sm:gap-2 bg-white/10 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border border-white/20">
                  <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                  <span>Draft 50% Completed • On Process</span>
                </div>
                
                <div className="text-[11px] sm:text-xs font-mono text-white font-bold flex items-center gap-1.5 sm:gap-2 bg-white/10 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border border-white/20">
                  <Lock size={12} className="text-amber-300 shrink-0" />
                  <span>Logline Confidential • Tap to Inspect</span>
                </div>
              </div>
            </div>

            {/* Right Action & Progress Widget */}
            <div className="w-full lg:w-80 glass-panel p-3.5 sm:p-5 rounded-2xl space-y-3 sm:space-y-4 shrink-0 border border-white/25 bg-black/90 shadow-inner">
              <div className="space-y-1.5 sm:space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs uppercase text-white font-bold">
                  <span className="flex items-center gap-1.5 text-white font-bold">
                    <FileText size={12} className="text-emerald-400 shrink-0" />
                    Screenplay Writing
                  </span>
                  <span className="font-extrabold text-white">50%</span>
                </div>
                <div className="h-2 sm:h-2.5 w-full rounded-full bg-black/80 overflow-hidden border border-white/20">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-500 rounded-full"
                    style={{ width: '50%' }}
                  ></div>
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs uppercase text-white font-bold">
                  <span className="flex items-center gap-1.5 text-white font-bold">
                    <ShieldAlert size={12} className="text-amber-300 shrink-0" />
                    Cyber &amp; Story Architecture
                  </span>
                  <span className="font-extrabold text-white">85%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/80 overflow-hidden border border-white/20">
                  <div
                    className="h-full bg-amber-400 transition-all duration-500 rounded-full"
                    style={{ width: '85%' }}
                  ></div>
                </div>
              </div>

              <button className="w-full mt-2 py-3 px-4 rounded-xl bg-amber-400 text-black font-extrabold text-xs flex items-center justify-center gap-2 transition-all duration-200 hover:bg-amber-300 shadow-lg cursor-pointer">
                <Eye size={15} />
                <span>Click to View Project Brief</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Interactive Modal View for ONEGRID */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-card border border-white/25 p-6 sm:p-10 shadow-2xl bg-black/90 text-white space-y-6 custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 p-2 rounded-full glass-badge text-white/70 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div className="space-y-3 border-b border-white/15 pb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-1 font-mono text-xs text-emerald-300 uppercase tracking-widest">
                <Terminal size={12} />
                <span>FEATURE SCREENPLAY IN PROGRESS • 50% COMPLETE</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white flex items-center gap-3">
                ONEGRID
              </h2>
              <p className="text-sm sm:text-base text-amber-200/90 font-mono">
                GENRE: HIGH-CONCEPT CYBERCRIME THRILLER
              </p>
            </div>

            {/* Detailed Story Vision & Craft Description */}
            <div className="space-y-6 text-white/85 text-sm sm:text-base leading-relaxed">
              <div className="p-5 rounded-2xl glass-panel border border-sky-400/30 bg-sky-950/20 space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-widest text-sky-300 flex items-center gap-2 font-semibold">
                  <Sparkles size={14} />
                  CREATIVE VISION & STORY ORIGIN
                </h4>
                <p className="text-white/90 leading-relaxed">
                  Crafted at the intersection of lived engineering college experiences, modern digital vulnerabilities, and extensive story research—<strong>ONEGRID</strong> is being envisioned as a grand, monumental cybercrime cinematic masterpiece.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl glass-panel border border-white/10 space-y-2 bg-black/40">
                  <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs uppercase font-semibold">
                    <Cpu size={14} />
                    <span>Technical & Cyber Synergy</span>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Uniting deep technical cybersecurity expertise with advanced cinematic storytelling techniques to deliver authentic digital realism on screen.
                  </p>
                </div>

                <div className="p-4 rounded-xl glass-panel border border-white/10 space-y-2 bg-black/40">
                  <div className="flex items-center gap-2 text-amber-300 font-mono text-xs uppercase font-semibold">
                    <ShieldAlert size={14} />
                    <span>Real-World Realities</span>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Inspired by actual digital threats faced daily, blended with imaginative narrative beats and high-stakes drama.
                  </p>
                </div>
              </div>

              {/* Progress Meters in Modal */}
              <div className="p-5 rounded-2xl glass-panel border border-white/15 space-y-4 bg-black/50">
                <h4 className="text-xs font-mono uppercase tracking-widest text-white/70">
                  CURRENT SCREENPLAY STATUS
                </h4>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white">Screenplay Writing (Act I & II)</span>
                    <span className="text-emerald-400 font-bold">50% Completed (On Process)</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-black/80 overflow-hidden border border-white/20">
                    <div className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 rounded-full" style={{ width: '50%' }}></div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-amber-300/80 pt-1">
                  <Lock size={12} />
                  <span>Logline & script beats are confidential during active drafting.</span>
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-4 border-t border-white/15 flex justify-end">
              <button
                onClick={handleCloseModal}
                className="px-6 py-2.5 rounded-full bg-white text-black font-medium text-xs hover:bg-white/90 transition-colors cursor-pointer"
              >
                Close Overview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

