import { useCallback, useEffect, useRef, useState } from 'react';
import { ACHIEVEMENTS } from '../data/portfolio.js';

const TOTAL_ACHIEVEMENTS = ACHIEVEMENTS.length;
const VAULT_ANGLE_STEP = 360 / TOTAL_ACHIEVEMENTS;
const VAULT_WHEEL_THRESHOLD = 220;
const VAULT_WHEEL_COOLDOWN = 750;

export default function AchievementsSection({ prefersReducedMotion, isVisible }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [rotation, setRotation] = useState(0);
  const [vaultRadius] = useState(() => (window.innerWidth < 768 ? 135 : 185));

  activeIndexRef.current = activeIndex;

  const selectAchievement = useCallback((targetIdx) => {
    const currentIdx = activeIndexRef.current;
    if (targetIdx < 0 || targetIdx >= TOTAL_ACHIEVEMENTS || targetIdx === currentIdx) return;
    const diff = targetIdx - currentIdx;
    activeIndexRef.current = targetIdx;
    setActiveIndex(targetIdx);
    setRotation((prev) => prev - diff * VAULT_ANGLE_STEP);
  }, []);

  const nextAchievement = useCallback(() => {
    if (activeIndexRef.current < TOTAL_ACHIEVEMENTS - 1) {
      selectAchievement(activeIndexRef.current + 1);
    }
  }, [selectAchievement]);

  const prevAchievement = useCallback(() => {
    if (activeIndexRef.current > 0) {
      selectAchievement(activeIndexRef.current - 1);
    }
  }, [selectAchievement]);

  // Arrow-key navigation while the vault section is visible.
  useEffect(() => {
    function handleKeyDown(e) {
      const section = sectionRef.current;
      if (!section || !section.classList.contains('is-visible')) return;
      if (e.key === 'ArrowRight') nextAchievement();
      if (e.key === 'ArrowLeft') prevAchievement();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextAchievement, prevAchievement]);

  // Wheel gesture stepping: one artifact per threshold, final forward step moves to contact.
  useEffect(() => {
    const achievementsSection = sectionRef.current;
    if (!achievementsSection) return undefined;

    let vaultWheelLock = false;
    let vaultWheelDelta = 0;
    let vaultWheelResetTimer = null;
    let vaultWheelLockTimer = null;

    function handleWheel(e) {
      if (e.target.closest('button') && !e.target.closest('.pedestal-slot')) {
        return;
      }

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const isForward = delta > 0;
      const isBackward = delta < 0;

      if (isBackward && activeIndexRef.current === 0) {
        vaultWheelDelta = 0;
        return;
      }

      e.preventDefault();

      if (vaultWheelLock) {
        return;
      }

      vaultWheelDelta += delta;
      clearTimeout(vaultWheelResetTimer);
      vaultWheelResetTimer = setTimeout(() => {
        vaultWheelDelta = 0;
      }, 240);

      if (Math.abs(vaultWheelDelta) < VAULT_WHEEL_THRESHOLD) {
        return;
      }

      const stepForward = vaultWheelDelta > 0;
      vaultWheelDelta = 0;
      vaultWheelLock = true;

      if (stepForward && activeIndexRef.current === TOTAL_ACHIEVEMENTS - 1) {
        const contactEl = document.getElementById('screen-04');
        if (contactEl) {
          contactEl.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      } else if (stepForward) {
        nextAchievement();
      } else if (!stepForward) {
        prevAchievement();
      }

      vaultWheelLockTimer = setTimeout(() => {
        vaultWheelLock = false;
        vaultWheelDelta = 0;
      }, VAULT_WHEEL_COOLDOWN);
    }

    achievementsSection.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      achievementsSection.removeEventListener('wheel', handleWheel);
      clearTimeout(vaultWheelResetTimer);
      clearTimeout(vaultWheelLockTimer);
    };
  }, [nextAchievement, prefersReducedMotion, prevAchievement]);

  const current = ACHIEVEMENTS[activeIndex];
  const isLast = activeIndex === TOTAL_ACHIEVEMENTS - 1;

  return (
    <section
      aria-label="Interactive 3D Trophy Vault"
      className={`screen-section relative flex flex-col justify-center items-center px-6 overflow-hidden bg-black${isVisible ? ' is-visible' : ''}`}
      data-screen="03"
      id="screen-achievements"
      ref={sectionRef}
    >
      {/* Subtle Ambient Radial Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.08) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-auto" id="vault-stage">
        {/* Left/Center: 3D Rotating Pedestal Carousel (7 cols on desktop) */}
        <div className="lg:col-span-7 relative h-[340px] md:h-[440px] flex items-center justify-center vault-scene select-none cursor-grab active:cursor-grabbing" id="carousel-viewport">
          {/* Isometric Floor Reference Ring */}
          <div className="pointer-events-none absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-white/15" style={{ transform: 'rotateX(72deg) translateY(90px)' }} />
          <div className="pointer-events-none absolute w-[180px] h-[180px] md:w-[240px] md:h-[240px] rounded-full border border-white/10" style={{ transform: 'rotateX(72deg) translateY(90px)' }} />

          {/* 3D Carousel Container */}
          <div className="vault-carousel relative w-full h-full" id="vault-carousel" style={{ transform: `rotateY(${rotation}deg)` }}>
            {ACHIEVEMENTS.map((item, idx) => {
              const angle = idx * VAULT_ANGLE_STEP;
              const isActive = idx === activeIndex;
              const slotStyle = {
                transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${vaultRadius}px)`,
                opacity: isActive ? 1 : 0.45,
                zIndex: isActive ? 20 : 1,
              };
              const boxClass = isActive
                ? 'artifact-float mb-4 relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-xl border border-white bg-zinc-900/90 text-white transition-all duration-300 backdrop-blur-md artifact-box'
                : 'artifact-float mb-4 relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-xl border border-white/20 bg-zinc-950/60 text-zinc-400 group-hover:border-white/60 group-hover:text-white transition-all duration-300 backdrop-blur-md artifact-box';
              const plateClass = isActive
                ? 'pedestal-base w-24 h-24 md:w-28 md:h-28 rounded-lg border border-white/80 bg-zinc-900/60 transition-all duration-300 flex items-center justify-center pedestal-plate'
                : 'pedestal-base w-24 h-24 md:w-28 md:h-28 rounded-lg border border-white/15 bg-black/40 transition-all duration-300 flex items-center justify-center pedestal-plate';
              const labelClass = isActive
                ? 'mt-4 font-label-sm text-label-sm tracking-wider text-white transition-colors duration-300 pedestal-label'
                : 'mt-4 font-label-sm text-label-sm tracking-wider text-zinc-400 group-hover:text-white transition-colors duration-300 pedestal-label';

              return (
                <button
                  aria-label={item.title}
                  className="pedestal-slot group focus:outline-none"
                  key={item.id}
                  onClick={() => selectAchievement(idx)}
                  style={slotStyle}
                  type="button"
                >
                  <div className="flex flex-col items-center">
                    <div className={boxClass} data-idx={idx}>
                      <span className="material-symbols-outlined text-[32px] md:text-[38px] transition-colors duration-300">{item.icon}</span>
                      <span className="absolute -top-2.5 -right-2.5 font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-black border border-white/25 text-zinc-400">{item.id}</span>
                    </div>
                    <div className={plateClass} data-idx={idx}>
                      <div className="w-12 h-12 rounded border border-white/15" />
                    </div>
                    <span className={labelClass} data-idx={idx}>
                      {item.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Floating Monochrome HUD Card (5 cols on desktop) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div
            className="bg-zinc-950/85 backdrop-blur-md border border-white/20 rounded-xl p-6 md:p-8 transition-all duration-300 hud-enter"
            id="hud-card"
            key={activeIndex}
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/15">
              <span className="font-label-sm text-label-sm text-zinc-400" id="hud-index">{`ARTIFACT ${current.id} / 0${TOTAL_ACHIEVEMENTS}`}</span>
              <span className="font-label-sm text-label-sm text-white px-2.5 py-1 rounded border border-white/20 bg-black" id="hud-status">VERIFIED</span>
            </div>
            <div className="mb-6">
              <h2 className="space-font font-headline-md text-headline-md text-white mb-2" id="hud-title">
                {current.title}
              </h2>
              <p className="font-label-lg text-label-lg text-zinc-400" id="hud-org">
                {current.org}
              </p>
            </div>
            <p className="font-body-sm text-body-sm text-zinc-300 mb-6 leading-relaxed" id="hud-desc">
              {current.desc}
            </p>

            {/* Impact Metrics Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15">
              <div>
                <p className="font-label-sm text-label-sm text-zinc-400 mb-1">DATE</p>
                <p className="font-label-lg text-label-lg text-white" id="hud-date">{current.date}</p>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-zinc-400 mb-1">IMPACT</p>
                <p className="font-label-lg text-label-lg text-white" id="hud-impact">{current.impact}</p>
              </div>
            </div>
          </div>

          {/* Step & Prev/Next Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div aria-label="Achievement Steps" className="flex items-center gap-2" role="tablist">
              {ACHIEVEMENTS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    className={isActive
                      ? 'step-btn font-label-sm text-label-sm px-3 py-1.5 rounded border border-white bg-white text-black transition-all duration-200 active:scale-95'
                      : 'step-btn font-label-sm text-label-sm px-3 py-1.5 rounded border border-white/20 bg-zinc-950 text-zinc-400 hover:border-white/60 hover:text-white transition-all duration-200 active:scale-95'}
                    data-step={idx}
                    key={item.id}
                    onClick={() => selectAchievement(idx)}
                    type="button"
                  >
                    {item.id}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <button
                aria-label="Previous Achievement"
                className="p-2 rounded border border-white/20 bg-zinc-950 hover:border-white text-zinc-400 hover:text-white transition-colors duration-200 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-white/20 disabled:hover:text-zinc-400"
                disabled={activeIndex === 0}
                id="prev-btn"
                onClick={prevAchievement}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px] block">arrow_back</span>
              </button>
              <button
                aria-label="Next Achievement"
                className="p-2 rounded border border-white/20 bg-zinc-950 hover:border-white text-zinc-400 hover:text-white transition-colors duration-200 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-white/20 disabled:hover:text-zinc-400"
                disabled={isLast}
                id="next-btn"
                onClick={nextAchievement}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px] block">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* End-of-List Scroll Down Prompt */}
          <div
            className={`mt-4 flex items-center justify-end transition-opacity duration-300${isLast ? '' : ' opacity-0 pointer-events-none'}`}
            id="achievements-scroll-down"
          >
            <button
              className="nav-scroll-trigger inline-flex items-center gap-2 font-label-sm text-label-sm text-white tracking-widest hover:text-zinc-300 transition-colors"
              data-target="screen-04"
              onClick={() => {
                const contactEl = document.getElementById('screen-04');
                if (contactEl) {
                  contactEl.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start',
                  });
                }
              }}
              type="button"
            >
              <span>SCROLL DOWN ↓</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
