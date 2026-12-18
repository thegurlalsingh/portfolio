import { useCallback, useEffect, useRef, useState } from 'react';
import AboutSection from './components/AboutSection.jsx';
import AchievementsSection from './components/AchievementsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import DominoOverlay from './components/DominoOverlay.jsx';
import HeroSection from './components/HeroSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import SectionIndicator from './components/SectionIndicator.jsx';
import StackSection from './components/StackSection.jsx';
import usePrefersReducedMotion from './hooks/usePrefersReducedMotion.js';

function normalizeScreenId(screenId) {
  if (screenId === 'screen-about') return 'screen-01';
  if (screenId === 'screen-achievements') return 'screen-03';
  return screenId;
}

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef(null);
  const heroApiRef = useRef(null);
  const aboutApiRef = useRef(null);
  const projectsApiRef = useRef(null);
  const stackApiRef = useRef(null);

  const [dominoRun, setDominoRun] = useState(0);
  const [visibleSections, setVisibleSections] = useState(() => new Set(['screen-01']));
  const [activeScreen, setActiveScreen] = useState('screen-01');

  const handleDominoComplete = useCallback(() => {
    heroApiRef.current?.runDecryption?.();
  }, []);

  const replayTransition = useCallback(() => {
    setDominoRun((count) => count + 1);
  }, []);

  const scrollToId = useCallback((targetId) => {
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [prefersReducedMotion]);

  // IntersectionObserver for scroll transitions and active section indicator.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const sections = container.querySelectorAll(
      '.screen-section, .about-pinned-section, .projects-pinned-section, .stack-pinned-section',
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setVisibleSections((prev) => {
              if (prev.has(id)) return prev;
              const next = new Set(prev);
              next.add(id);
              return next;
            });
            setActiveScreen(normalizeScreenId(id));
          }
        });
      },
      {
        root: container,
        threshold: 0.25,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Single rAF-throttled scroll listener drives the about, projects, and stack choreography.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let scrollRaf = null;
    const handleScroll = () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => {
        aboutApiRef.current?.update();
        projectsApiRef.current?.update();
        stackApiRef.current?.update();
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, []);

  return (
    <>
      {/* Opening Domino-Cascade Transition Overlay */}
      <DominoOverlay
        onComplete={handleDominoComplete}
        prefersReducedMotion={prefersReducedMotion}
        runToken={dominoRun}
      />

      {/* Fixed Minimal TopNavBar */}
      {/* Fixed Bottom-Center Horizontal Section Indicator */}
      <SectionIndicator activeScreen={activeScreen} onNavigate={scrollToId} />

      {/* Main Vertical Scroll Container */}
      <main className="scroll-container" id="scroll-container" ref={containerRef}>
        <HeroSection
          apiRef={heroApiRef}
          isVisible={visibleSections.has('screen-01')}
          onReplayTransition={replayTransition}
          onScrollTo={scrollToId}
          prefersReducedMotion={prefersReducedMotion}
        />
        <AboutSection apiRef={aboutApiRef} containerRef={containerRef} />
        <ProjectsSection
          apiRef={projectsApiRef}
          containerRef={containerRef}
          isVisible={visibleSections.has('screen-02')}
        />
        <StackSection
          apiRef={stackApiRef}
          containerRef={containerRef}
          prefersReducedMotion={prefersReducedMotion}
        />
        <AchievementsSection
          isVisible={visibleSections.has('screen-achievements')}
          prefersReducedMotion={prefersReducedMotion}
        />
        <ContactSection isVisible={visibleSections.has('screen-04')} />
      </main>
    </>
  );
}
