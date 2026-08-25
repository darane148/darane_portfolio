import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, Check, Clapperboard, Film, Sparkles, Instagram, Linkedin, Facebook, MessageCircle, Loader2, Zap } from 'lucide-react';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    regarding: 'FEATURE FILM DIRECTING',
    customRegarding: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setErrorMessage("Unable to send your pitch. Please try again.");
      return;
    }

    setIsSubmitting(true);
    const subjectText = formData.regarding === 'OTHER / CUSTOM' && formData.customRegarding
      ? formData.customRegarding
      : formData.regarding;

    try {
      const response = await fetch('/api/send-pitch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          regarding: subjectText,
          customRegarding: formData.customRegarding,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmittedName(formData.name);
        setSubmitted(true);
        // Clear form fields after successful submission
        setFormData({
          name: '',
          phone: '',
          regarding: 'FEATURE FILM DIRECTING',
          customRegarding: '',
          message: '',
        });
      } else {
        setErrorMessage("Unable to send your pitch. Please try again.");
      }
    } catch (err) {
      console.error('Form submission network error:', err);
      setErrorMessage("Unable to send your pitch. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="relative z-10 w-full pt-16 sm:pt-20 md:pt-24 pb-28 sm:pb-16 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto min-h-screen flex flex-col justify-start">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between border-b border-white/15 pb-6 sm:pb-8 mb-6 sm:mb-12">
        <div>
          <Reveal delay={100}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 glass-badge px-3 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-white mb-2.5 sm:mb-4">
              <Mail size={12} className="text-amber-300" />
              <span>Contact &amp; Pitch Submissions</span>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white drop-shadow-lg">
              Contact Darane Shivanganam
            </h2>
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.15em] text-amber-300 mt-1.5 sm:mt-2">
              Advertisement Director &amp; Commercial Video Production in Erode, Tamil Nadu
            </p>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <p className="max-w-md text-xs sm:text-base text-white/80 leading-relaxed drop-shadow-md">
            Looking for cinematic advertisements, brand films, social media reels, or commercial video production in Erode? Reach out to Darane Shivanganam for script writing, direction, storyboarding, and creative visual execution.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12">
        {/* Left Info Panel */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          {/* Glassmorphism Mindset & Readiness Card */}
          <Reveal delay={150}>
            <div className="rounded-2xl glass-panel p-4 sm:p-5 border border-amber-400/40 bg-black/60 backdrop-blur-md shadow-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-amber-300 font-extrabold">
                  <Sparkles size={13} className="text-amber-400 animate-pulse" />
                  <span>CAN-DO EXECUTION MINDSET</span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/40 font-semibold">
                  100% SELF-DRIVEN
                </span>
              </div>

              <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-sans">
                "I built this entire website independently—proving that nothing is impossible when passion drives execution. I specialize in turning complex challenges into extraordinary outcomes."
              </p>

              <div className="p-2.5 sm:p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="text-[11px] sm:text-xs font-bold text-amber-200 flex items-center gap-1.5">
                  <Zap size={13} className="text-amber-400" />
                  <span>30-Day Skill Mastery Guarantee</span>
                </div>
                <p className="text-[11px] sm:text-xs text-white/80 leading-relaxed">
                  Tell me what skill or tool your project requires—I will master it within a month and deliver high-impact results for you.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-0.5">
                <span className="text-[10px] sm:text-[11px] font-mono bg-amber-400/15 text-amber-300 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md border border-amber-400/30">
                  🔥 Passionate
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono bg-sky-400/15 text-sky-300 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md border border-sky-400/30">
                  🧠 Ready to Learn
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono bg-purple-400/15 text-purple-300 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md border border-purple-400/30">
                  🌍 Ready to Travel
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono bg-emerald-400/15 text-emerald-300 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md border border-emerald-400/30">
                  🤝 Ready to Work
                </span>
              </div>

              <div className="pt-2 text-[11px] sm:text-xs font-medium text-amber-200/90 italic border-t border-white/10 flex items-center justify-between">
                <span>"Let's start the conversation!"</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="rounded-2xl glass-panel p-4 sm:p-8 space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-2.5 rounded-xl glass-badge">
                  <Clapperboard size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-wider text-white uppercase">DARANE</h3>
                  <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/60">Aspiring Cinema Director</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Every major creative milestone begins with a single conversation. Please do not hesitate to reach out or call directly—I am always ready to connect and discuss your vision.
              </p>

              <div className="space-y-2.5 sm:space-y-3 pt-3 sm:pt-4 border-t border-white/10">
                <a
                  href="tel:+916380370570"
                  className="group flex items-center gap-3 text-xs sm:text-sm text-white/90 hover:text-white transition-all p-3 sm:p-3.5 rounded-xl sm:rounded-2xl glass-card cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-400/30 group-hover:bg-sky-500/30 transition-colors">
                    <Phone size={16} />
                  </div>
                  <div>
                    <div className="font-mono text-[9px] sm:text-[10px] uppercase text-white/50">Direct Phone Call</div>
                    <span className="font-medium text-white">+91 6380370570</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/916380370570"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 text-sm text-white/90 hover:text-white transition-all p-3.5 rounded-2xl glass-card cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 group-hover:bg-emerald-500/30 transition-colors">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-white/50">WhatsApp Direct Chat</div>
                    <span className="font-medium text-white">Chat on WhatsApp</span>
                  </div>
                </a>

                <a
                  href="mailto:daraneshivakumar@gmail.com"
                  className="group flex items-center gap-3.5 text-sm text-white/90 hover:text-white transition-all p-3.5 rounded-2xl glass-card cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30 group-hover:bg-amber-500/30 transition-colors">
                    <Mail size={18} />
                  </div>
                  <div className="overflow-hidden">
                    <div className="font-mono text-[10px] uppercase text-white/50">Direct Email</div>
                    <span className="font-medium text-white truncate block">daraneshivakumar@gmail.com</span>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/daraneshiva_creator/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 text-sm text-white/90 hover:text-white transition-all p-3.5 rounded-2xl glass-card cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-pink-500/20 text-pink-300 border border-pink-400/30 group-hover:bg-pink-500/30 transition-colors">
                    <Instagram size={18} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-white/50">Instagram</div>
                    <span className="font-medium text-white">@daraneshiva_creator</span>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/darane/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 text-sm text-white/90 hover:text-white transition-all p-3.5 rounded-2xl glass-card cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-400/30 group-hover:bg-blue-500/30 transition-colors">
                    <Linkedin size={18} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-white/50">LinkedIn Profile</div>
                    <span className="font-medium text-white">in/darane</span>
                  </div>
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61559553449172"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 text-sm text-white/90 hover:text-white transition-all p-3.5 rounded-2xl glass-card cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 group-hover:bg-blue-600/30 transition-colors">
                    <Facebook size={18} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-white/50">Facebook Profile</div>
                    <span className="font-medium text-white">Darane Shivanganam</span>
                  </div>
                </a>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=3PXM%2B7HJ+Kollankoil,+Tamil+Nadu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 text-sm text-white/90 hover:text-white transition-all p-3.5 rounded-2xl glass-card cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-400/30 group-hover:bg-rose-500/30 transition-colors">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-white/50">Location / Address</div>
                    <span className="font-medium text-white block">3PXM+7HJ Kollankoil, Tamil Nadu</span>
                    <span className="text-[11px] text-amber-300/90 font-mono">Erode, Tamil Nadu, India</span>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7">
          <Reveal delay={300}>
            <div className="rounded-2xl glass-panel p-4 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.15em] text-white/70 mb-1.5 sm:mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Director / Producer Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl glass-input px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-white placeholder-white/40"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.15em] text-white/70 mb-1.5 sm:mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl glass-input px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-white placeholder-white/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.15em] text-white/70 mb-1.5 sm:mb-2">
                      Regarding / Subject *
                    </label>
                    <select
                      value={formData.regarding}
                      onChange={(e) => setFormData({ ...formData, regarding: e.target.value })}
                      className="w-full rounded-xl glass-input px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-white cursor-pointer"
                    >
                      <option value="CINEMATIC ADVERTISEMENTS & BRAND FILMS" className="bg-[#121216] text-white">CINEMATIC ADVERTISEMENTS &amp; BRAND FILMS</option>
                      <option value="COMMERCIAL VIDEO PRODUCTION" className="bg-[#121216] text-white">COMMERCIAL VIDEO PRODUCTION</option>
                      <option value="SOCIAL MEDIA REELS & PROMOS" className="bg-[#121216] text-white">SOCIAL MEDIA REELS &amp; PROMOS</option>
                      <option value="SCRIPT WRITING & STORYBOARDING" className="bg-[#121216] text-white">SCRIPT WRITING &amp; STORYBOARDING</option>
                      <option value="CREATIVE DIRECTION & ACTING DIRECTION" className="bg-[#121216] text-white">CREATIVE DIRECTION &amp; ACTING DIRECTION</option>
                      <option value="FEATURE FILM DIRECTING" className="bg-[#121216] text-white">FEATURE FILM DIRECTING</option>
                      <option value="OTHER / CUSTOM" className="bg-[#121216] text-white">OTHER / CUSTOM INQUIRY</option>
                    </select>

                    {formData.regarding === 'OTHER / CUSTOM' && (
                      <input
                        type="text"
                        required
                        placeholder="Specify topic / regarding..."
                        value={formData.customRegarding}
                        onChange={(e) => setFormData({ ...formData, customRegarding: e.target.value })}
                        className="w-full rounded-xl glass-input px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-white placeholder-white/40 mt-3"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.15em] text-white/70 mb-1.5 sm:mb-2">
                      Paragraph / Project Brief *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Type your project brief, commercial advertisement requirements, timeline, budget, or ideas..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl glass-input px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-white placeholder-white/40"
                    />
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs font-medium text-center">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-white py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wider uppercase text-black hover:bg-white/90 disabled:opacity-70 flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-xl active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin text-black" />
                        <span>Sending Brief Directly to Darane...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND YOUR PROJECT BRIEF</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full glass-badge text-emerald-400 mb-4 border border-emerald-400/40">
                    <Check size={28} />
                  </div>
                  <h3 className="text-2xl font-medium text-white">Pitch Sent Successfully.</h3>
                  <p className="text-sm text-white/90 max-w-md mx-auto leading-relaxed">
                    Pitch Sent Successfully. Darane will contact you soon.
                  </p>
                  {submittedName && (
                    <p className="text-xs text-white/60 font-mono">
                      Thank you, {submittedName}! Your brief was delivered to daraneshivakumar@gmail.com.
                    </p>
                  )}
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMessage(null);
                      setFormData({
                        name: '',
                        phone: '',
                        regarding: 'FEATURE FILM DIRECTING',
                        customRegarding: '',
                        message: '',
                      });
                    }}
                    className="mt-4 px-5 py-2.5 rounded-full glass-button text-xs font-medium text-white cursor-pointer"
                  >
                    Send Another Pitch Brief
                  </button>
                </div>
              )}

            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

