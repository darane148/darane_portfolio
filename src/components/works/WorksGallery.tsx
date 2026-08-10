import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Sparkles, Film, Instagram, Clapperboard, Video, Award } from 'lucide-react';

export const WorksGallery: React.FC = () => {
  const instagramRepostUrl = 'https://www.instagram.com/daraneshiva_creator/reposts/?hl=en';

  const highlights = [
    {
      title: 'Commercial Ad Films & Directions',
      role: 'Ad Director & Concept Creator',
      desc: 'Directed high-conversion commercial films with cinematic camera work and brand storytelling for clients.',
      tag: 'DIRECTOR REEL',
      color: 'from-amber-500/20 via-rose-500/10 to-transparent',
      borderColor: 'border-amber-400/30',
    },
    {
      title: 'Creative Content Writing & Shoots',
      role: 'Content Writer & Coordinator',
      desc: 'From script ideation to on-set execution for viral short-form promotional ad campaigns.',
      tag: 'CREATIVE WRITING',
      color: 'from-purple-500/20 via-indigo-500/10 to-transparent',
      borderColor: 'border-purple-400/30',
    },
    {
      title: 'Cinematography & Anamorphic Framing',
      role: 'Director of Photography (Sony A7S III)',
      desc: 'High dynamic range low-light camera operation, handheld tracking, and color grading.',
      tag: 'CINEMATOGRAPHY',
      color: 'from-cyan-500/20 via-blue-500/10 to-transparent',
      borderColor: 'border-cyan-400/30',
    },
    {
      title: 'Post-Production & Sound Design',
      role: 'Lead Video Editor (DaVinci Resolve)',
      desc: 'Narrative editing, dialogue pacing, atmospheric sound design, and color space transforms.',
      tag: 'POST-PRODUCTION',
      color: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      borderColor: 'border-emerald-400/30',
    },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-4">
      {/* Hero Showcase Callout Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black border border-amber-400/30 shadow-2xl space-y-6 text-center sm:text-left"
      >
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400/20 to-purple-500/20 text-amber-300 border border-amber-400/40 text-xs font-mono font-extrabold uppercase tracking-wider shadow-sm">
              <Sparkles size={14} className="text-amber-400" />
              <span>OFFICIAL CREATOR REPO-SHOWCASE</span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Watch All Commercial Ad Reels & Reshares
            </h3>

            <p className="text-base text-white/80 leading-relaxed font-normal">
              To view the full portfolio of commercial ad film directions, creative content writing, cinematography, and official brand reshares, visit my dedicated creator account on Instagram.
            </p>
          </div>

          <div className="shrink-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 p-0.5 shadow-2xl animate-pulse">
              <div className="w-full h-full rounded-[22px] bg-black flex items-center justify-center text-white">
                <Instagram size={40} className="text-pink-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Primary Action Button */}
        <div className="relative z-10 pt-4 flex flex-col sm:flex-row items-center gap-4 border-t border-white/10">
          <a
            href={instagramRepostUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-mono font-extrabold text-sm uppercase tracking-wider shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <Instagram size={20} className="group-hover:rotate-12 transition-transform" />
            <span>Go to @daraneshiva_creator Reposts</span>
            <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>

          <span className="text-xs font-mono text-white/50 text-center sm:text-left">
            Redirects directly to Instagram official reposts tab
          </span>
        </div>
      </motion.div>

      {/* Showcase Categories Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {highlights.map((item, idx) => (
          <motion.a
            key={item.title}
            href={instagramRepostUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            className={`group p-6 rounded-2xl bg-gradient-to-br ${item.color} bg-zinc-950/80 border ${item.borderColor} hover:border-amber-400/60 shadow-xl transition-all duration-300 hover:-translate-y-1 block`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] uppercase font-extrabold px-3 py-1 rounded-full bg-white/10 text-amber-300 border border-white/10">
                {item.tag}
              </span>
              <ExternalLink size={16} className="text-white/40 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>

            <h4 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors mb-1">
              {item.title}
            </h4>

            <p className="text-xs font-mono text-amber-300/80 mb-2 font-semibold">
              {item.role}
            </p>

            <p className="text-xs text-white/70 leading-relaxed">
              {item.desc}
            </p>
          </motion.a>
        ))}
      </div>
    </div>
  );
};
