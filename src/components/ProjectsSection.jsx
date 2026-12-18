import { useEffect, useRef } from 'react';
import { PROJECTS } from '../data/portfolio.js';

const INITIAL_SLIDE_STYLES = [
  { opacity: 1, transform: 'translateY(0px)', pointerEvents: 'auto' },
  { opacity: 0, transform: 'translateY(90px)', pointerEvents: 'none' },
  { opacity: 0, transform: 'translateY(180px)', pointerEvents: 'none' },
];

export default function ProjectsSection({ containerRef, apiRef, isVisible }) {
  const sectionRef = useRef(null);
  const slideRefs = useRef([]);
  const counterRef = useRef(null);
  const dotRefs = useRef([]);

  useEffect(() => {
    const projectsSection = sectionRef.current;
    const container = containerRef.current;
    if (!projectsSection || !container) return undefined;

    const projectSlides = slideRefs.current.filter(Boolean);
    if (!projectSlides.length) return undefined;

    function updatePinnedProjects() {
      const sectionTop = projectsSection.offsetTop;
      const scrollableHeight = Math.max(1, projectsSection.offsetHeight - container.clientHeight);
      const progress = Math.max(0, Math.min(1, (container.scrollTop - sectionTop) / scrollableHeight));
      const exactIndex = progress * (projectSlides.length - 1);
      const activeIndex = Math.round(exactIndex);

      projectSlides.forEach((slide, i) => {
        const delta = exactIndex - i;
        const translateY = -delta * 90;
        const opacity = Math.max(0, 1 - Math.abs(delta) * 1.75);

        slide.style.transform = `translateY(${translateY.toFixed(1)}px)`;
        slide.style.opacity = opacity.toFixed(3);
        slide.style.pointerEvents = Math.abs(delta) < 0.35 ? 'auto' : 'none';
      });

      if (counterRef.current) {
        counterRef.current.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(projectSlides.length).padStart(2, '0')}`;
      }

      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        const isMatch = i === activeIndex;
        dot.classList.toggle('w-5', isMatch);
        dot.classList.toggle('bg-white', isMatch);
        dot.classList.toggle('w-2', !isMatch);
        dot.classList.toggle('bg-white/25', !isMatch);
      });
    }

    apiRef.current = { update: updatePinnedProjects };
    updatePinnedProjects();

    return () => {
      apiRef.current = null;
    };
  }, [apiRef, containerRef]);

  return (
    <section
      className={`projects-pinned-section relative${isVisible ? ' is-visible' : ''}`}
      data-screen="02"
      id="screen-02"
      ref={sectionRef}
    >
      {/* Sticky Full-Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-4 sm:px-8 md:px-12 py-8 md:py-12 z-10">
        {/* Stationary Prominent Rounded Border Frame */}
        <div className="reveal-curtain relative w-full max-w-[1200px] h-full max-h-[82vh] border border-white/25 rounded-2xl bg-black/90 backdrop-blur-md p-6 sm:p-10 md:p-14 flex flex-col justify-between overflow-hidden shadow-[0_0_80px_rgba(255,255,255,0.04)]">
          {/* Frame Top Bar: Section Title & Progress Indicator */}
          <div className="flex items-center justify-between border-b border-white/15 pb-4 shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-label-sm text-label-sm text-white/60">02 // SELECTED WORK</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-1.5" id="project-dots">
                <span className="project-dot w-5 h-1 rounded-full bg-white transition-all duration-300" ref={(el) => { dotRefs.current[0] = el; }} />
                <span className="project-dot w-2 h-1 rounded-full bg-white/25 transition-all duration-300" ref={(el) => { dotRefs.current[1] = el; }} />
                <span className="project-dot w-2 h-1 rounded-full bg-white/25 transition-all duration-300" ref={(el) => { dotRefs.current[2] = el; }} />
              </div>
              <span className="font-label-sm text-label-sm text-white tracking-widest" id="project-counter" ref={counterRef}>01 / 03</span>
            </div>
          </div>

          {/* Animated Project Content Stage */}
          <div className="relative flex-1 w-full overflow-hidden my-4">
            {PROJECTS.map((project, index) => (
              <article
                className="project-slide absolute inset-0 flex flex-col justify-center"
                data-project-index={project.index}
                key={project.title}
                ref={(el) => { slideRefs.current[index] = el; }}
                style={INITIAL_SLIDE_STYLES[index]}
              >
                <div className="max-w-3xl">
                  <span className="font-label-sm text-label-sm text-zinc-400 tracking-[0.14em] uppercase block mb-3">{project.code}</span>
                  <h2 className="syne-font text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white mb-6 leading-[0.95]">
                    {project.title}
                  </h2>
                  <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-zinc-300 mb-8 max-w-2xl leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {project.tags.map((tag) => (
                      <span className="font-label-sm text-label-sm bg-zinc-900 border border-white/15 text-zinc-200 px-3 py-1.5 rounded-lg" key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      className="inline-flex items-center gap-2 bg-white text-black hover:bg-zinc-200 font-label-lg text-label-lg px-5 py-2.5 rounded-lg transition-all duration-200 active:scale-95"
                      href={project.liveUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span>View Live Project</span>
                      <span className="material-symbols-outlined text-base" data-icon="north_east">north_east</span>
                    </a>
                    <a
                      className="inline-flex items-center gap-2 border border-white/30 text-white hover:border-white hover:bg-white/10 font-label-lg text-label-lg px-5 py-2.5 rounded-lg transition-all duration-200 active:scale-95"
                      href={project.sourceUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span>Source Code</span>
                      <span className="material-symbols-outlined text-base" data-icon="code">code</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Frame Bottom Bar: Scroll Hint */}
          <div className="flex items-center justify-between border-t border-white/15 pt-4 shrink-0">
            <span className="font-label-sm text-label-sm text-zinc-500">SCROLL TO EXPLORE PROJECTS</span>
            <span className="material-symbols-outlined text-zinc-400 text-base animate-bounce" data-icon="arrow_downward">arrow_downward</span>
          </div>
        </div>
      </div>

      {/* Snap-Align Spacers for Project 02 and Project 03 */}
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
    </section>
  );
}
