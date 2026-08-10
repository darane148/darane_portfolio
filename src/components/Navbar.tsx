import React, { useState } from 'react';
import { Film, X, Check, Clapperboard, Calendar, Volume2, VolumeX } from 'lucide-react';
import { Reveal } from './Reveal';
import { playSubtleClick, playCinematicWoosh, isSoundEnabled, setSoundEnabled } from '../utils/audioUtils';

interface NavbarProps {
  onOpenConsultation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [audioMuted, setAudioMuted] = useState(!isSoundEnabled());

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Journey', href: '#about' },
    { name: 'Resume', href: '#resume' },
    { name: 'Screenplays', href: '#upcoming', badge: '3' },
    { name: 'Journal', href: '#journal', badge: 'New' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playSubtleClick();
    const targetId = href === '#' ? 'landing' : href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleSound = () => {
    const nextState = audioMuted; // toggles current state
    setSoundEnabled(nextState);
    setAudioMuted(!nextState);
    if (nextState) {
      playCinematicWoosh();
    }
  };

  const handleCtaClick = () => {
    playSubtleClick();
    if (onOpenConsultation) {
      onOpenConsultation();
    } else {
      setShowModal(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setShowModal(false);
        setEmail('');
        setProjectTitle('');
      }, 2000);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/15 bg-black/30 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)] transition-colors duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 md:px-12 py-4">
          {/* Logo */}
          <Reveal delay={0}>
            <a
              href="#"
              onClick={(e) => handleNavClick(e, '#')}
              className="flex items-center gap-2.5 text-white hover:opacity-95 transition-opacity"
            >
              <div className="p-2 rounded-xl glass-badge">
                <Clapperboard size={20} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-semibold tracking-wider leading-none uppercase">DARANE</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/70 mt-0.5">aspiring director</span>
              </div>
            </a>
          </Reveal>

          {/* Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link, i) => (
              <Reveal key={link.name} delay={100 + i * 80}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="group relative flex items-center gap-1 text-xs uppercase tracking-[0.15em] font-mono text-white/80 hover:text-white transition-colors duration-300"
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <sup className="font-mono text-[9px] text-white font-semibold px-1.5 py-0.5 rounded-full glass-badge">
                      {link.badge}
                    </sup>
                  )}
                </a>
              </Reveal>
            ))}
          </nav>

          {/* Right Actions - Sound Toggle */}
          <div className="flex items-center gap-2.5">
            <Reveal delay={450}>
              <button
                onClick={toggleSound}
                title={audioMuted ? "Enable Cinematic Sound Effects" : "Mute Cinematic Sound Effects"}
                className={`p-2.5 rounded-full glass-badge hover:bg-white/20 transition-all duration-300 cursor-pointer text-white/80 hover:text-white flex items-center justify-center ${
                  !audioMuted ? 'text-amber-300 border-amber-400/40' : 'text-white/50'
                }`}
              >
                {!audioMuted ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Pitch / Director Meeting Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl transition-all duration-300">
          <div className="relative w-full max-w-md rounded-2xl glass-panel p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10"
            >
              <X size={20} />
            </button>

            {!submitted ? (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clapperboard size={18} className="text-white" />
                  <span className="text-xs font-mono tracking-[0.15em] text-white/70 uppercase">
                    Director Collaboration
                  </span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2">
                  Pitch a Project to Darane
                </h3>
                <p className="text-sm text-white/75 mb-6 leading-relaxed">
                  Have a script, co-production proposal, or directorial concept? Connect directly with Darane for a pitch session.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.15em] text-white/70 mb-2">
                      Project Title or Subject
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sci-Fi Feature Script Review"
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm text-white placeholder-white/40 mb-3"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-[0.15em] text-white/70 mb-2">
                      Producer / Studio Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="producer@studio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm text-white placeholder-white/40"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-white py-3 text-sm font-medium text-black hover:bg-white/90 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Calendar size={16} />
                    <span>Request Pitch Meeting</span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="py-8 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full glass-badge text-white mb-4">
                  <Check size={24} />
                </div>
                <h3 className="text-xl font-medium text-white">Pitch Request Sent</h3>
                <p className="text-sm text-white/75">
                  Thank you! Darane and his directorial team will review your proposal and respond promptly.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

