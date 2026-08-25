import React, { useState } from 'react';
import { X, Check, Clapperboard, Calendar, Volume2, VolumeX, Menu, Phone, MessageCircle, Mail, Instagram, Linkedin, FileText, Award, Compass } from 'lucide-react';
import { Reveal } from './Reveal';
import { playSubtleClick, playCinematicWoosh, isSoundEnabled, setSoundEnabled } from '../utils/audioUtils';

interface NavbarProps {
  activeSection?: string;
  onOpenConsultation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = 'landing', onOpenConsultation }) => {
  const [showModal, setShowModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [audioMuted, setAudioMuted] = useState(!isSoundEnabled());

  const navLinks = [
    { id: 'landing', name: 'Home', href: '#', icon: Clapperboard },
    { id: 'about', name: 'Journey', href: '#about', icon: Compass },
    { id: 'resume', name: 'Resume', href: '#resume', icon: Award },
    { id: 'upcoming', name: 'Screenplays', href: '#upcoming', badge: 'Draft', icon: FileText },
    { id: 'contact', name: 'Contact', href: '#contact', icon: Mail },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playSubtleClick();
    setMobileMenuOpen(false);
    const targetId = href === '#' ? 'landing' : href.replace('#', '');
    const container = document.getElementById('main-scroll-container');
    const targetEl = document.getElementById(targetId);
    if (container && targetEl) {
      container.scrollTo({ top: targetEl.offsetTop, behavior: 'smooth' });
    } else if (targetEl) {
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
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/15 bg-black/50 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-colors duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 md:px-12 py-2.5 sm:py-4">
          {/* Logo */}
          <Reveal delay={0}>
            <a
              href="#"
              onClick={(e) => handleNavClick(e, '#')}
              className="flex items-center gap-2 sm:gap-2.5 text-white hover:opacity-95 transition-opacity"
            >
              <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl glass-badge">
                <Clapperboard size={17} className="text-white sm:size-[20px]" />
              </div>
              <div className="flex flex-col">
                <span className="text-base sm:text-xl font-semibold tracking-wider leading-none uppercase">DARANE</span>
                <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.18em] text-white/70 mt-0.5">aspiring director</span>
              </div>
            </a>
          </Reveal>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link, i) => {
              const isActive = activeSection === link.id;
              return (
                <Reveal key={link.name} delay={100 + i * 60}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`group relative flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-mono transition-all duration-300 py-1 ${
                      isActive ? 'text-amber-300 font-bold' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.badge && (
                      <sup className="font-mono text-[9px] text-amber-300 font-semibold px-1.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30">
                        {link.badge}
                      </sup>
                    )}
                    {/* Active Underline Pill */}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-amber-400 rounded-full shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                    )}
                  </a>
                </Reveal>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Quick Contact CTA on Desktop */}
            <a
              href="tel:+916380370570"
              onClick={() => playSubtleClick()}
              className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-[11px] uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-95"
            >
              <Phone size={13} className="text-amber-400" />
              <span>+91 63803 70570</span>
            </a>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              title={audioMuted ? "Enable Cinematic Sound Effects" : "Mute Cinematic Sound Effects"}
              className={`p-2.5 rounded-full glass-badge hover:bg-white/20 transition-all duration-300 cursor-pointer text-white/80 hover:text-white flex items-center justify-center ${
                !audioMuted ? 'text-amber-300 border-amber-400/40' : 'text-white/50'
              }`}
            >
              {!audioMuted ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => {
                playSubtleClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle Mobile Navigation Menu"
              className="md:hidden p-2.5 rounded-full glass-badge text-white/90 active:scale-95 transition-transform"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu / Fullscreen Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/90 backdrop-blur-2xl md:hidden pt-20 px-6 pb-24 overflow-y-auto flex flex-col justify-between animate-fadeIn"
        >
          {/* Top Section / Links List */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300">Portfolio Navigation</span>
                <span className="text-xl font-bold text-white uppercase">Darane Shivanganam</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full bg-white/10 text-white/70 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10 text-white font-mono text-sm uppercase tracking-wider active:bg-amber-400 active:text-black transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} className="text-amber-400" />
                      <span>{link.name}</span>
                    </div>
                    {link.badge && (
                      <span className="px-2 py-0.5 text-[10px] rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
                        {link.badge}
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Quick 1-Tap Contact Action Bar */}
            <div className="p-4 rounded-2xl bg-black/60 border border-white/15 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/70 block">
                Direct Contact
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="tel:+916380370570"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-sky-500/20 border border-sky-400/30 text-sky-300 font-mono text-xs font-bold active:scale-95 transition-transform"
                >
                  <Phone size={15} />
                  <span>Call Direct</span>
                </a>
                <a
                  href="https://wa.me/916380370570"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-mono text-xs font-bold active:scale-95 transition-transform"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center justify-around pt-2 border-t border-white/10">
                <a 
                  href="mailto:daraneshivakumar@gmail.com" 
                  className="p-2 rounded-lg bg-white/5 text-amber-300"
                  title="Email"
                >
                  <Mail size={16} />
                </a>
                <a 
                  href="https://www.instagram.com/daraneshiva_creator/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 text-pink-300"
                  title="Instagram"
                >
                  <Instagram size={16} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/darane/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 text-blue-300"
                  title="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Pitch CTA Button */}
          <div className="pt-6">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenConsultation) {
                  onOpenConsultation();
                } else {
                  setShowModal(true);
                }
              }}
              className="w-full py-3.5 rounded-full bg-amber-400 text-black font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-transform"
            >
              <Calendar size={16} />
              <span>Book Pitch Meeting with Darane</span>
            </button>
          </div>
        </div>
      )}

      {/* Pitch / Director Meeting Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl transition-all duration-300">
          <div className="relative w-full max-w-md rounded-2xl glass-panel p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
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
                      className="w-full rounded-xl glass-input px-4 py-3 text-base text-white placeholder-white/40 mb-3"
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
                      className="w-full rounded-xl glass-input px-4 py-3 text-base text-white placeholder-white/40"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-white py-3.5 text-sm font-medium text-black hover:bg-white/90 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95"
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


