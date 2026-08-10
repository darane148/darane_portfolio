import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, Calendar, ArrowRight, ChevronLeft, ChevronRight, Sparkles, Tag, Share2, Check, Clapperboard, Compass, GraduationCap, Send, ExternalLink } from 'lucide-react';
import { Reveal } from './Reveal';
import { journalArticles, getArticleBySlug } from '../data/journalArticles';
import { JournalArticle } from '../types/journal';
import { updateArticleSeo } from '../utils/seoUtils';
import { playSubtleClick } from '../utils/audioUtils';

interface JournalSectionProps {
  activeArticleSlug?: string | null;
  onSelectArticle?: (slug: string | null) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({
  activeArticleSlug,
  onSelectArticle
}) => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'cinema' | 'lessons'>('all');
  const [copied, setCopied] = useState(false);

  // Sync with active article prop or hash
  useEffect(() => {
    if (activeArticleSlug) {
      const art = getArticleBySlug(activeArticleSlug);
      if (art) {
        setSelectedArticle(art);
        updateArticleSeo(art);
        return;
      }
    }

    // Check hash location
    const hash = window.location.hash;
    if (hash.startsWith('#journal/')) {
      const slug = hash.replace('#journal/', '');
      const art = getArticleBySlug(slug);
      if (art) {
        setSelectedArticle(art);
        updateArticleSeo(art);
        return;
      }
    }

    setSelectedArticle(null);
    updateArticleSeo(null);
  }, [activeArticleSlug]);

  const handleOpenArticle = (slug: string) => {
    playSubtleClick();
    const art = getArticleBySlug(slug);
    if (art) {
      setSelectedArticle(art);
      window.history.pushState(null, '', `#journal/${slug}`);
      updateArticleSeo(art);
      if (onSelectArticle) onSelectArticle(slug);
    }
  };

  const handleCloseArticle = () => {
    playSubtleClick();
    setSelectedArticle(null);
    window.history.pushState(null, '', '#journal');
    updateArticleSeo(null);
    if (onSelectArticle) onSelectArticle(null);
  };

  const handleShare = () => {
    playSubtleClick();
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Filtered lists
  const cinemaSeriesArticles = journalArticles.filter(
    (a) => a.series === 'Cinema Ennai Thedi Vandha Kadhai'
  ).sort((a, b) => (a.partNumber || 0) - (b.partNumber || 0));

  const lessonsSeriesArticles = journalArticles.filter(
    (a) => a.series === 'Lessons From The Journey'
  ).sort((a, b) => (a.partNumber || 0) - (b.partNumber || 0));

  const displayedArticles = journalArticles.filter((article) => {
    if (activeTab === 'cinema') return article.series === 'Cinema Ennai Thedi Vandha Kadhai';
    if (activeTab === 'lessons') return article.series === 'Lessons From The Journey';
    return true;
  });

  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0a] text-white pt-20 sm:pt-24 pb-16 px-5 sm:px-8 md:px-12 flex flex-col justify-start">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-6xl w-full relative z-10">
        {/* Header Title */}
        <div className="mb-10">
          <Reveal delay={0}>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/30 glass-badge px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-amber-300">
              <BookOpen size={12} className="text-amber-400" />
              <span>Filmmaking &amp; Production Journal</span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-xl">
              Journal &amp; Insights
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/70 font-sans leading-relaxed">
              Personal filmmaking reflections, directorial notes, and professional lessons on commercial video production, advertisement filmmaking, script writing, and visual storytelling by <strong>Darane Shivanganam</strong>.
            </p>
          </Reveal>
        </div>

        {/* Series Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-3 border-b border-white/10 pb-4">
          <button
            onClick={() => { playSubtleClick(); setActiveTab('all'); }}
            className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-amber-400 text-black font-semibold shadow-lg'
                : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/10'
            }`}
          >
            All Articles ({journalArticles.length})
          </button>

          <button
            onClick={() => { playSubtleClick(); setActiveTab('cinema'); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'cinema'
                ? 'bg-amber-400 text-black font-semibold shadow-lg'
                : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/10'
            }`}
          >
            <Compass size={13} />
            <span>Cinema Ennai Thedi Vandha Kadhai (4 Parts)</span>
          </button>

          <button
            onClick={() => { playSubtleClick(); setActiveTab('lessons'); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'lessons'
                ? 'bg-amber-400 text-black font-semibold shadow-lg'
                : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/10'
            }`}
          >
            <GraduationCap size={13} />
            <span>Lessons From The Journey (5 Articles)</span>
          </button>
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedArticles.map((article, index) => (
            <Reveal key={article.slug} delay={150 + index * 60}>
              <article
                onClick={() => handleOpenArticle(article.slug)}
                className="group relative flex flex-col justify-between rounded-2xl glass-card p-6 border border-white/10 hover:border-amber-400/40 transition-all duration-300 cursor-pointer hover:-translate-y-1 shadow-xl bg-black/40 backdrop-blur-md h-full"
              >
                <div>
                  {/* Category & Date */}
                  <div className="flex items-center justify-between font-mono text-[11px] text-amber-300/90 uppercase tracking-wider mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 truncate max-w-[170px]">
                      {article.series || article.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-white/50 shrink-0">
                      <Clock size={12} />
                      <span>{article.readingTime}</span>
                    </div>
                  </div>

                  {/* Part Badge if applicable */}
                  {article.partNumber && (
                    <div className="mb-2 font-mono text-[11px] text-amber-400 font-semibold tracking-wider uppercase">
                      Part {article.partNumber}
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-amber-300 transition-colors leading-snug mb-3">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-white/70 line-clamp-3 leading-relaxed mb-6">
                    {article.excerpt}
                  </p>
                </div>

                {/* Footer Meta */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-white/60">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-amber-400" />
                    <span>{new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-amber-300 font-medium group-hover:translate-x-1 transition-transform">
                    Read Story <ArrowRight size={13} />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full Article Overlay Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/90 backdrop-blur-xl overflow-y-auto custom-scrollbar animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-[#111116] border border-white/15 rounded-3xl p-5 sm:p-10 shadow-2xl my-auto text-white">
            {/* Close button */}
            <button
              onClick={handleCloseArticle}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider z-20"
              aria-label="Close Journal Article"
            >
              <ChevronLeft size={16} /> Back
            </button>

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 font-mono text-xs text-white/50 uppercase tracking-widest mb-6 pr-24 overflow-x-auto">
              <a href="#landing" onClick={handleCloseArticle} className="hover:text-amber-300 transition-colors">Home</a>
              <span>/</span>
              <button onClick={handleCloseArticle} className="hover:text-amber-300 transition-colors">Journal</button>
              <span>/</span>
              <span className="text-amber-300 truncate max-w-[200px] sm:max-w-xs">{selectedArticle.title}</span>
            </nav>

            {/* Category & Reading Time */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-amber-300 mb-4">
              <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 uppercase tracking-wider">
                {selectedArticle.series || selectedArticle.category}
              </span>
              {selectedArticle.partNumber && (
                <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-white font-mono">
                  Part {selectedArticle.partNumber}
                </span>
              )}
              <span className="text-white/40">•</span>
              <span className="flex items-center gap-1 text-white/60">
                <Clock size={13} /> {selectedArticle.readingTime}
              </span>
              <span className="text-white/40">•</span>
              <span className="flex items-center gap-1 text-white/60">
                <Calendar size={13} /> {new Date(selectedArticle.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            {/* Main Article Title */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              {selectedArticle.title}
            </h1>

            {/* Author Bar & Share */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-white/10 mb-8">
              <div className="flex items-center gap-3">
                <img
                  src={selectedArticle.author.image}
                  alt={selectedArticle.author.name}
                  className="w-12 h-12 rounded-full object-cover border border-amber-400/40"
                />
                <div>
                  <div className="font-medium text-white flex items-center gap-1.5 text-sm sm:text-base">
                    <span>{selectedArticle.author.name}</span>
                    <Sparkles size={14} className="text-amber-400" />
                  </div>
                  <div className="text-xs text-white/60 font-mono">
                    {selectedArticle.author.role}
                  </div>
                </div>
              </div>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass-badge hover:bg-white/15 text-xs font-mono uppercase tracking-wider text-amber-300 transition-all cursor-pointer"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Share2 size={14} />}
                <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
              </button>
            </div>

            {/* Full Journey Navigation bar if part of Cinema Ennai Thedi Vandha Kadhai */}
            {selectedArticle.series === 'Cinema Ennai Thedi Vandha Kadhai' && (
              <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-400/30">
                <div className="font-mono text-xs text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Compass size={14} />
                  <span>Full Journey: Cinema Ennai Thedi Vandha Kadhai Series</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
                  {cinemaSeriesArticles.map((part) => (
                    <button
                      key={part.slug}
                      onClick={() => handleOpenArticle(part.slug)}
                      className={`p-2 rounded.lg border text-left transition-all ${
                        part.slug === selectedArticle.slug
                          ? 'bg-amber-400 text-black border-amber-400 font-bold'
                          : 'bg-black/40 text-white/80 border-white/10 hover:border-amber-400/40'
                      }`}
                    >
                      <div className="text-[10px] opacity-75">Part 0{part.partNumber}</div>
                      <div className="truncate text-xs">{part.title.split(':')[0]}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Series Tracker bar if part of Lessons From The Journey */}
            {selectedArticle.series === 'Lessons From The Journey' && (
              <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-400/30">
                <div className="font-mono text-xs text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <GraduationCap size={14} />
                  <span>Lessons From The Journey Series</span>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {lessonsSeriesArticles.map((art) => (
                    <button
                      key={art.slug}
                      onClick={() => handleOpenArticle(art.slug)}
                      className={`px-3 py-1.5 rounded-md border text-left transition-all truncate max-w-[220px] ${
                        art.slug === selectedArticle.slug
                          ? 'bg-amber-400 text-black border-amber-400 font-bold'
                          : 'bg-black/40 text-white/80 border-white/10 hover:border-amber-400/40'
                      }`}
                    >
                      {art.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Article Content */}
            <div
              className="prose prose-invert prose-amber max-w-none text-white/85 text-sm sm:text-base leading-relaxed font-sans space-y-4
                prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight
                prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-3 prose-h2:text-amber-300 prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2
                prose-p:leading-relaxed prose-p:text-white/80
                prose-ul:list-disc prose-ul:pl-5 prose-ul:space-y-2
                prose-ol:list-decimal prose-ol:pl-5 prose-ol:space-y-2
                prose-blockquote:border-l-4 prose-blockquote:border-amber-400 prose-blockquote:bg-amber-500/10 prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-xl prose-blockquote:italic prose-blockquote:text-amber-200
                prose-strong:text-white prose-strong:font-semibold
                prose-a:text-amber-300 prose-a:underline hover:prose-a:text-amber-200"
              dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
            />

            {/* What I Am Still Learning Section if available */}
            {selectedArticle.whatIAmStillLearning && (
              <div className="mt-10 p-6 rounded-2xl bg-amber-500/10 border border-amber-400/30">
                <h3 className="text-base sm:text-lg font-bold text-amber-300 font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Sparkles size={16} />
                  What I Am Still Learning
                </h3>
                <ul className="space-y-2 font-sans text-xs sm:text-sm text-white/80 list-disc pl-5">
                  {selectedArticle.whatIAmStillLearning.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Research & Professional Context Section if available */}
            {selectedArticle.researchSources && selectedArticle.researchSources.length > 0 && (
              <div className="mt-6 p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-xs sm:text-sm font-bold text-white/80 font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
                  <BookOpen size={14} className="text-amber-400" />
                  Research &amp; Professional Context
                </h3>
                <div className="space-y-3 font-mono text-xs text-white/70">
                  {selectedArticle.researchSources.map((source, idx) => (
                    <div key={idx} className="border-l-2 border-amber-400/60 pl-3">
                      <div className="font-semibold text-amber-300 flex items-center gap-1">
                        <span>{source.title}</span>
                        {source.url && (
                          <a href={source.url} target="_blank" rel="noopener noreferrer" className="hover:text-white inline-inline-flex items-center">
                            <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                      {source.note && <div className="text-[11px] text-white/60 mt-0.5">{source.note}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags list */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-white/50 mb-3">
                <Tag size={13} className="text-amber-400" />
                <span>Related Topics &amp; Keywords</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Prev / Next Article Navigation Buttons */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedArticle.prevSlug ? (
                <button
                  onClick={() => handleOpenArticle(selectedArticle.prevSlug!)}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 text-left transition-all cursor-pointer group"
                >
                  <div className="text-[10px] font-mono uppercase text-amber-400 flex items-center gap-1 mb-1">
                    <ChevronLeft size={12} /> Previous Story
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-amber-300 truncate">
                    {getArticleBySlug(selectedArticle.prevSlug)?.title}
                  </div>
                </button>
              ) : <div />}

              {selectedArticle.nextSlug ? (
                <button
                  onClick={() => handleOpenArticle(selectedArticle.nextSlug!)}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 text-right transition-all cursor-pointer group"
                >
                  <div className="text-[10px] font-mono uppercase text-amber-400 flex items-center justify-end gap-1 mb-1">
                    Next Story <ChevronRight size={12} />
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-amber-300 truncate">
                    {getArticleBySlug(selectedArticle.nextSlug)?.title}
                  </div>
                </button>
              ) : <div />}
            </div>

            {/* Article Author & CTA Footer Box */}
            <div className="mt-8 p-6 rounded-2xl glass-card border border-amber-400/30 bg-amber-500/10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <Clapperboard size={36} className="text-amber-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-white text-base mb-1">
                    Explore More From {selectedArticle.author.name}'s Journey
                  </h4>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Advertisement Director &amp; Shoot Coordinator at Twinkle Media based in Erode, Tamil Nadu.
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                onClick={handleCloseArticle}
                className="shrink-0 flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 text-black font-bold font-mono text-xs uppercase tracking-wider hover:bg-amber-300 transition-all shadow-lg hover:shadow-amber-400/20"
              >
                <Send size={14} />
                <span>Start a Project</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
