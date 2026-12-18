import { Fragment, useEffect, useRef } from 'react';
import { ABOUT_WORDS } from '../data/portfolio.js';

export default function AboutSection({ containerRef, apiRef }) {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const progressPercentRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const wordCounterRef = useRef(null);
  const wordRefs = useRef([]);

  useEffect(() => {
    const aboutSection = sectionRef.current;
    const container = containerRef.current;
    if (!aboutSection || !container) return undefined;

    const wordSpans = wordRefs.current;
    const totalWords = wordSpans.length;

    function updateAboutReveal() {
      if (!wordSpans.length) return;
      const sectionTop = aboutSection.offsetTop;
      const scrollableDistance = Math.max(1, aboutSection.offsetHeight - container.clientHeight);
      const scrolled = Math.max(0, container.scrollTop - sectionTop);
      const progress = Math.min(1, Math.max(0, scrolled / scrollableDistance));

      const pct = Math.round(progress * 100);
      if (progressBarRef.current) progressBarRef.current.style.width = pct + '%';
      if (progressPercentRef.current) progressPercentRef.current.textContent = String(pct).padStart(2, '0') + '%';

      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = progress > 0.04 ? '0' : '1';
      }

      const activeCount = Math.floor(progress * totalWords);
      if (wordCounterRef.current) wordCounterRef.current.textContent = String(activeCount).padStart(2, '0');

      wordSpans.forEach((span, idx) => {
        if (!span) return;
        if (idx < activeCount) {
          span.classList.add('is-active');
        } else {
          span.classList.remove('is-active');
        }
      });
    }

    apiRef.current = { update: updateAboutReveal };
    updateAboutReveal();

    return () => {
      apiRef.current = null;
    };
  }, [apiRef, containerRef]);

  return (
    <section className="about-pinned-section relative bg-black" data-screen="01" id="screen-about" ref={sectionRef}>
      {/* Sticky Centered Viewport */}
      <div className="h-screen sticky top-0 flex flex-col justify-between px-6 md:px-16 py-24 max-w-[1200px] mx-auto">
        {/* Minimalist Section Header & Scroll Progress */}
        <div className="flex items-center justify-between w-full pt-2">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-white inline-block" />
            <span className="font-label-sm text-label-sm text-on-surface-variant tracking-widest">01 // ABOUT</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-24 md:w-32 h-[1px] bg-surface-container-highest overflow-hidden relative">
              <div className="h-full bg-on-surface w-0 transition-all duration-75" id="about-progress-bar" ref={progressBarRef} style={{ width: '0%' }} />
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant tabular-nums" id="about-progress-percent" ref={progressPercentRef}>00%</span>
          </div>
        </div>

        {/* Massive Statement */}
        <div className="my-auto py-8">
          <h2
            className="space-font font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg leading-tight tracking-tight font-bold"
            id="reveal-statement"
            style={{ fontSize: 'clamp(2.75rem, 6.2vw, 6rem)', lineHeight: '1.05' }}
          >
            {ABOUT_WORDS.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="reveal-word" ref={(el) => { wordRefs.current[index] = el; }}>{word}</span>
                {index < ABOUT_WORDS.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h2>
        </div>

        {/* Bottom Scroll Indicator & Readout */}
        <div className="flex items-center justify-between w-full pb-2">
          <div className="flex items-center gap-2 transition-opacity duration-300" id="about-scroll-indicator" ref={scrollIndicatorRef} style={{ opacity: 1 }}>
            <span aria-hidden="true" className="material-symbols-outlined text-on-surface-variant text-body-sm">south</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant tracking-widest">SCROLL TO REVEAL</span>
          </div>
          <div className="font-label-sm text-label-sm text-on-surface-variant hidden sm:block">
            <span id="word-counter" ref={wordCounterRef}>00</span> / <span id="word-total">{String(ABOUT_WORDS.length).padStart(2, '0')}</span> WORDS
          </div>
        </div>
      </div>

      {/* Snap-Align Spacers for Slower About Reveal (500vh total) */}
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
    </section>
  );
}
