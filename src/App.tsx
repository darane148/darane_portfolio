import { useEffect, useState, useRef } from 'react';
import { ScrollVideo } from './components/ScrollVideo';
import { Navbar } from './components/Navbar';
import { SectionOne } from './components/SectionOne';
import { SectionTwo } from './components/SectionTwo';
import { ResumeSection } from './components/ResumeSection';
import { UpcomingSection } from './components/UpcomingSection';
import { JournalSection } from './components/JournalSection';
import { ContactSection } from './components/ContactSection';
import { CinematicSection } from './components/CinematicSection';
import { playCinematicWoosh } from './utils/audioUtils';

export default function App() {
  const [, setConsultationOpen] = useState(false);
  const activeSectionRef = useRef<string>('landing');

  // Parallax pointer tracking
  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
    };

    const updateParallax = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      document.documentElement.style.setProperty('--mx', currentX.toFixed(4));
      document.documentElement.style.setProperty('--my', currentY.toFixed(4));

      rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = requestAnimationFrame(updateParallax);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Cinematic section snap audio cues (Soft Woosh)
  useEffect(() => {
    const sectionIds = ['landing', 'about', 'resume', 'upcoming', 'journal', 'contact'];
    const container = document.getElementById('main-scroll-container');
    
    let isInitialRender = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const newSectionId = entry.target.id;
            if (activeSectionRef.current !== newSectionId) {
              activeSectionRef.current = newSectionId;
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
        threshold: 0.55,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative h-screen w-screen bg-[#0a0a0a] text-white selection:bg-[#fdf1e1]/30 selection:text-[#fdf1e1] antialiased font-sans overflow-hidden">
      {/* Fixed scroll-scrubbed video background layer */}
      <ScrollVideo />

      {/* Foreground relative wrapper */}
      <div className="relative z-10 w-full h-full">
        <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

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

          {/* Section 5 — Journal & Insights */}
          <CinematicSection id="journal">
            <JournalSection />
          </CinematicSection>

          {/* Section 6 — Contact & Pitch Submissions */}
          <CinematicSection id="contact">
            <ContactSection />
          </CinematicSection>
        </main>
      </div>
    </div>
  );
}




