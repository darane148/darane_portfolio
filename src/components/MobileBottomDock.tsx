import React, { useState } from 'react';
import { Home, Compass, Award, FileText, Mail, Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { playSubtleClick } from '../utils/audioUtils';

interface MobileBottomDockProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenConsultation?: () => void;
}

export const MobileBottomDock: React.FC<MobileBottomDockProps> = ({
  activeSection,
  onNavigate,
}) => {
  const [showContactSheet, setShowContactSheet] = useState(false);

  const navItems = [
    { id: 'landing', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: Compass },
    { id: 'resume', label: 'Resume', icon: Award },
    { id: 'upcoming', label: 'Scripts', icon: FileText },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeSection)
  );

  const handleItemClick = (id: string, e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    playSubtleClick();
    onNavigate(id);
  };

  const scrollToTop = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    playSubtleClick();
    onNavigate('landing');
  };

  return (
    <>
      {/* Quick Contact Sheet (Bottom Drawer) */}
      <AnimatePresence>
        {showContactSheet && (
          <motion.div 
            id="mobile-contact-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end md:hidden"
            onClick={() => setShowContactSheet(false)}
          >
            <motion.div 
              id="mobile-contact-sheet-modal"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              className="w-full bg-[#121214] border-t border-amber-400/40 rounded-t-3xl p-6 space-y-4 shadow-2xl pb-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-2" />
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white">Direct Connect with Darane</h4>
                <button 
                  id="mobile-contact-sheet-close"
                  onClick={() => setShowContactSheet(false)}
                  className="text-white/70 hover:text-white text-xs font-mono uppercase px-3 py-1.5 rounded-full bg-white/10 active:scale-95 cursor-pointer transition-transform"
                >
                  Close
                </button>
              </div>
              <p className="text-xs text-white/70">
                Advertisement Director, Screenplay Writer &amp; Filmmaker in Erode, Tamil Nadu.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  id="mobile-contact-sheet-call"
                  href="tel:+916380370570"
                  onClick={() => playSubtleClick()}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-sky-500/20 border border-sky-400/40 text-sky-300 font-mono text-xs font-bold active:scale-95 transition-transform"
                >
                  <Phone size={16} />
                  <span>Call Now</span>
                </a>

                <a
                  id="mobile-contact-sheet-whatsapp"
                  href="https://wa.me/916380370570"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSubtleClick()}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-xs font-bold active:scale-95 transition-transform"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                id="mobile-contact-sheet-open-form"
                onClick={(e) => {
                  setShowContactSheet(false);
                  handleItemClick('contact', e);
                }}
                className="w-full py-3 rounded-2xl bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer active:scale-98 transition-transform"
              >
                <Mail size={15} />
                <span>Open Full Contact &amp; Pitch Form</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom Navigation Bar for Mobile */}
      <div 
        id="mobile-bottom-dock-container"
        className="fixed bottom-3 left-3 right-3 z-40 md:hidden pointer-events-auto select-none touch-manipulation pb-[max(0.25rem,env(safe-area-inset-bottom))]"
      >
        <nav 
          id="mobile-bottom-nav-dock"
          aria-label="Mobile Navigation"
          className="mx-auto max-w-md w-full bg-[#121216]/95 backdrop-blur-2xl border border-white/20 rounded-full p-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.9)] flex items-center relative overflow-hidden will-change-transform"
        >
          {/* Hardware-Accelerated Gliding Active Pill (Zero-Glitch Spring Glide) */}
          <div className="relative flex-1 flex items-center">
            <div 
              className="absolute top-0 bottom-0 rounded-full bg-amber-400/15 border border-amber-400/35 shadow-[0_0_15px_rgba(251,191,36,0.25)] transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none"
              style={{
                width: `${100 / navItems.length}%`,
                transform: `translateX(${activeIndex * 100}%) translateZ(0)`,
              }}
            >
              {/* Amber Top Dot */}
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            </div>

            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeIndex === index;
              return (
                <button
                  key={item.id}
                  id={`mobile-dock-btn-${item.id}`}
                  onClick={(e) => handleItemClick(item.id, e)}
                  className={`flex-1 min-h-[46px] flex flex-col items-center justify-center py-1.5 px-0.5 rounded-full cursor-pointer relative touch-manipulation z-10 transition-all duration-200 active:scale-90 ${
                    isActive
                      ? 'text-amber-400 font-bold'
                      : 'text-white/60 hover:text-white'
                  }`}
                  title={item.label}
                  aria-label={`Navigate to ${item.label}`}
                >
                  <div className={`transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${isActive ? '-translate-y-0.5 scale-110' : 'scale-100'}`}>
                    <Icon size={18} className={isActive ? 'text-amber-400 stroke-[2.3]' : 'stroke-[1.7] text-white/70'} />
                  </div>
                  <span className={`text-[9px] font-mono uppercase tracking-wider mt-0.5 leading-none transition-opacity duration-200 ${isActive ? 'opacity-100 font-semibold' : 'opacity-70'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Call / WhatsApp Action Button */}
          <button
            id="mobile-dock-btn-quick-connect"
            onClick={() => {
              playSubtleClick();
              setShowContactSheet(true);
            }}
            className="flex items-center justify-center min-w-[42px] min-h-[42px] p-2 rounded-full bg-amber-400 text-black shadow-[0_0_15px_rgba(251,191,36,0.5)] ml-1 cursor-pointer touch-manipulation z-10 active:scale-90 transition-transform duration-150"
            title="Instant Connect"
            aria-label="Instant Connect Options"
          >
            <Phone size={16} className="fill-black text-black" />
          </button>
        </nav>
      </div>

      {/* Mobile Floating Back To Top Button */}
      <AnimatePresence>
        {activeSection !== 'landing' && (
          <motion.button
            id="mobile-floating-back-to-top"
            initial={{ scale: 0, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 15 }}
            whileTap={{ scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            onClick={scrollToTop}
            title="Scroll to Top"
            aria-label="Scroll to Top"
            className="fixed bottom-20 right-4 z-40 md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-full bg-black/85 border border-white/30 text-amber-300 shadow-2xl backdrop-blur-md cursor-pointer touch-manipulation"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
