import { useEffect, useState, useRef } from 'react';
import { ScrollVideo } from './components/ScrollVideo';
import { Navbar } from './components/Navbar';
import { SectionOne } from './components/SectionOne';
import { SectionTwo } from './components/SectionTwo';
import { ResumeSection } from './components/ResumeSection';
import { UpcomingSection } from './components/UpcomingSection';
import { ContactSection } from './components/ContactSection';
import { CinematicSection } from './components/CinematicSection';
import { MobileBottomDock } from './components/MobileBottomDock';
import { DesktopSideNavigator } from './components/DesktopSideNavigator';
import { playCinematicWoosh } from './utils/audioUtils';

export default function App() {
  const [, setConsultationOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('landing');
  const activeSectionRef = useRef<string>('landing');

  // Parallax pointer tracking for desktop only (idle-safe)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (isTouch) return; // Skip parallax on mobile touch screens to save battery & CPU

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;
    let isRunning = false;

    const updateParallax = () => {
      const diffX = targetX - currentX;
      const diffY = targetY - currentY;

      currentX += diffX * 0.1;
      currentY += diffY * 0.1;

      document.documentElement.style.setProperty('--mx', currentX.toFixed(4));
      document.documentElement.style.setProperty('--my', currentY.toFixed(4));

      if (Math.abs(diffX) > 0.0005 || Math.abs(diffY) > 0.0005) {
        rafId = requestAnimationFrame(updateParallax);
      } else {
        isRunning = false;
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;

      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Cinematic section snap audio cues & active section tracking
  useEffect(() => {
    const sectionIds = ['landing', 'about', 'resume', 'upcoming', 'contact'];
    const container = document.getElementById('main-scroll-container');
    
    let isInitialRender = true;

    // Scroll listener for 100% reliable position tracking on mobile and desktop
    const handleScroll = () => {
      if (!container) return;
      const scrollPos = container.scrollTop + container.clientHeight * 0.35;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          const matchedId = sectionIds[i];
          if (activeSectionRef.current !== matchedId) {
            activeSectionRef.current = matchedId;
            setActiveSection(matchedId);
          }
          break;
        }
      }
    };

    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const newSectionId = entry.target.id;
            if (activeSectionRef.current !== newSectionId) {
              activeSectionRef.current = newSectionId;
              setActiveSection(newSectionId);
              if (!isInitialRender) {
                playCinematicWoosh();
              }
            }
          }
        });
        isInitialRender = false;
      },
      {
        root: container,
        threshold: [0.15, 0.4],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
      observer.disconnect();
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    activeSectionRef.current = sectionId;
    const container = document.getElementById('main-scroll-container');
    const targetEl = document.getElementById(sectionId);
    
    if (container && targetEl) {
      const targetTop = targetEl.offsetTop;
      container.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    } else if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative h-screen w-screen bg-[#0a0a0a] text-white selection:bg-[#fdf1e1]/30 selection:text-[#fdf1e1] antialiased font-sans overflow-hidden">
      {/* Fixed scroll-scrubbed video background layer */}
      <ScrollVideo />

      {/* Foreground relative wrapper */}
      <div className="relative z-10 w-full h-full flex flex-col">
        <Navbar 
          activeSection={activeSection} 
          onOpenConsultation={() => setConsultationOpen(true)} 
        />

        {/* Cinematic Scroll Snap Container */}
        <main
          id="main-scroll-container"
          className="w-full h-screen overflow-y-auto snap-y scroll-smooth custom-scrollbar"
        >
          {/* Section 1 — Landing */}
          <CinematicSection id="landing">
            <SectionOne onOpenConsultation={() => setConsultationOpen(true)} />
          </CinematicSection>

          {/* Section 2 — About & Journey */}
          <CinematicSection id="about">
            <SectionTwo onOpenConsultation={() => setConsultationOpen(true)} />
          </CinematicSection>

          {/* Section 3 — Resume & Filmography */}
          <CinematicSection id="resume">
            <ResumeSection />
          </CinematicSection>

          {/* Section 4 — Screenplays & Writing Log */}
          <CinematicSection id="upcoming">
            <UpcomingSection />
          </CinematicSection>

          {/* Section 5 — Contact & Pitch Submissions */}
          <CinematicSection id="contact">
            <ContactSection />
          </CinematicSection>
        </main>

        {/* Desktop Interactive Side Navigator & Back-to-Top (Hidden on mobile) */}
        <DesktopSideNavigator
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        {/* Mobile Floating Bottom Dock (iOS Style Thumb Navigation) */}
        <MobileBottomDock
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenConsultation={() => setConsultationOpen(true)}
        />
      </div>
    </div>
  );
}




