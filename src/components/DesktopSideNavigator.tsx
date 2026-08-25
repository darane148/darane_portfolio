import React from 'react';
import { ArrowUp } from 'lucide-react';
import { playSubtleClick } from '../utils/audioUtils';

interface DesktopSideNavigatorProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const DesktopSideNavigator: React.FC<DesktopSideNavigatorProps> = ({
  activeSection,
  onNavigate,
}) => {
  const sections = [
    { id: 'landing', label: 'Home', num: '01' },
    { id: 'about', label: 'Journey', num: '02' },
    { id: 'resume', label: 'Resume', num: '03' },
    { id: 'upcoming', label: 'Screenplay', num: '04' },
    { id: 'contact', label: 'Contact', num: '05' },
  ];

  const handleClick = (id: string) => {
    playSubtleClick();
    onNavigate(id);
  };

  const scrollToTop = () => {
    playSubtleClick();
    onNavigate('landing');
  };

  return (
    <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-auto select-none">
      {/* Dots navigation rail */}
      <nav 
        aria-label="Desktop Section Navigator"
        className="glass-panel p-2 rounded-full flex flex-col items-center gap-2.5 shadow-2xl backdrop-blur-xl border border-white/15"
      >
        {sections.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => handleClick(sec.id)}
              className="group relative flex items-center justify-center p-1.5 rounded-full cursor-pointer focus:outline-none"
              title={`${sec.num} - ${sec.label}`}
              aria-label={`Jump to ${sec.label}`}
            >
              {/* Tooltip on hover */}
              <div className="absolute right-9 px-2.5 py-1 rounded-lg bg-black/90 border border-white/20 text-white font-mono text-[10px] uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none translate-x-2 group-hover:translate-x-0 shadow-xl flex items-center gap-1.5">
                <span className="text-amber-400 font-bold">{sec.num}</span>
                <span>{sec.label}</span>
              </div>

              {/* Indicator Dot / Pill */}
              <span
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? 'w-2.5 h-6 bg-gradient-to-b from-amber-300 to-amber-500 shadow-[0_0_12px_rgba(251,191,36,0.8)]'
                    : 'w-2 h-2 bg-white/40 group-hover:bg-white/90 group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Floating Back-to-Top Button for desktop */}
      {activeSection !== 'landing' && (
        <button
          onClick={scrollToTop}
          title="Scroll to Top"
          className="p-2.5 rounded-full glass-panel hover:bg-white/20 text-white/70 hover:text-white transition-all duration-200 border border-white/20 shadow-xl cursor-pointer hover:scale-110 active:scale-95"
          aria-label="Back to Top"
        >
          <ArrowUp size={15} />
        </button>
      )}
    </div>
  );
};
