import { useEffect, useRef, useState } from 'react';
import {
  STACK_LAYERS,
  STACK_SLABS,
  STACK_STAGE_TARGETS,
  STACK_Z_EXPLODED,
  STACK_Z_OVERVIEW,
} from '../data/portfolio.js';

const STAGE_NUMBERS = [0, 1, 2, 3, 4];
const STAGE_LABELS = ['00', '01', '02', '03', '04'];

export default function StackSection({ containerRef, apiRef, prefersReducedMotion }) {
  const sectionRef = useRef(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const stackShowcase = sectionRef.current;
    const container = containerRef.current;
    if (!stackShowcase || !container) return undefined;

    function updatePinnedStack() {
      const sectionTop = stackShowcase.offsetTop;
      const totalScrollable = Math.max(1, stackShowcase.offsetHeight - container.clientHeight);
      const progress = Math.max(0, Math.min(1, (container.scrollTop - sectionTop) / totalScrollable));

      let nextStage = 0;
      if (progress < 0.14) nextStage = 0;
      else if (progress < 0.36) nextStage = 1;
      else if (progress < 0.58) nextStage = 2;
      else if (progress < 0.80) nextStage = 3;
      else nextStage = 4;

      setStage(nextStage);
    }

    apiRef.current = { update: updatePinnedStack };
    updatePinnedStack();

    return () => {
      apiRef.current = null;
    };
  }, [apiRef, containerRef]);

  function scrollToStage(targetStage) {
    const stackShowcase = sectionRef.current;
    const container = containerRef.current;
    if (!stackShowcase || !container) return;
    const totalScrollable = Math.max(1, stackShowcase.offsetHeight - container.clientHeight);
    const targetY = stackShowcase.offsetTop + totalScrollable * STACK_STAGE_TARGETS[targetStage];
    container.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  const isOverview = stage === 0;
  const activeLayer = isOverview ? null : STACK_LAYERS[stage];
  const panelLayer = activeLayer || STACK_LAYERS[1];

  const isoStackTransform = isOverview
    ? 'rotateX(56deg) rotateZ(-42deg) scale(1)'
    : `rotateX(54deg) rotateZ(-42deg) scale(1.08) translateZ(${-STACK_Z_EXPLODED[activeLayer.id]}px)`;

  const stageBadgeText = isOverview ? 'OVERVIEW // 4 LAYERS' : activeLayer.code;

  return (
    <section className="stack-pinned-section relative" data-screen="03" id="screen-03" ref={sectionRef}>
      {/* Sticky 100vh Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between px-6 pt-16 pb-10">
        {/* Subtle Monochrome Grid Backdrop */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Top Section Header */}
        <div className="relative z-10 max-w-[1200px] mx-auto w-full flex items-end justify-between reveal-slide-skew">
          <div className="space-y-1.5">
            <p className="font-label-sm text-label-sm text-zinc-400 tracking-widest">ARCHITECTURE // SYSTEM OVERVIEW</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 font-label-sm text-label-sm px-3 py-1.5 rounded bg-zinc-950/90 border border-white/20 text-zinc-300" id="stageStateBadge">
            {stageBadgeText}
          </div>
        </div>

        {/* Centered Large 3D Isometric Stack */}
        <div className="iso-scene relative z-10 flex-1 flex items-center justify-center my-auto">
          <div
            className="iso-stack relative w-64 h-64 sm:w-80 sm:h-80 md:w-[360px] md:h-[360px]"
            id="isoStack"
            style={{ transform: isoStackTransform }}
          >
            {/* Vertical Connecting Wireframe Lines (4 corners) */}
            <div
              className="iso-pillar absolute top-0 left-0 w-[1px] bg-white/30 origin-bottom"
              id="pillar-tl"
              style={{ height: isOverview ? '84px' : '1260px', transform: 'rotateX(-90deg)', opacity: isOverview ? 0.25 : 0 }}
            />
            <div
              className="iso-pillar absolute top-0 right-0 w-[1px] bg-white/30 origin-bottom"
              id="pillar-tr"
              style={{ height: isOverview ? '84px' : '1260px', transform: 'rotateX(-90deg)', opacity: isOverview ? 0.25 : 0 }}
            />
            <div
              className="iso-pillar absolute bottom-0 left-0 w-[1px] bg-white/30 origin-bottom"
              id="pillar-bl"
              style={{ height: isOverview ? '84px' : '1260px', transform: 'rotateX(-90deg)', opacity: isOverview ? 0.25 : 0 }}
            />
            <div
              className="iso-pillar absolute bottom-0 right-0 w-[1px] bg-white/30 origin-bottom"
              id="pillar-br"
              style={{ height: isOverview ? '84px' : '1260px', transform: 'rotateX(-90deg)', opacity: isOverview ? 0.25 : 0 }}
            />

            {/* Layer 04: DEVOPS & TOOLS (Bottom) through Layer 01: FRONTEND (Top) */}
            {STACK_SLABS.map((slab) => {
              const id = slab.id;
              const isActive = !isOverview && id === activeLayer.id;

              let slabStyle;
              let dotClass;
              if (isOverview) {
                slabStyle = {
                  transform: `translateZ(${STACK_Z_OVERVIEW[id]}px)`,
                  opacity: 1,
                  pointerEvents: 'auto',
                  borderColor: id === '01' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(255, 255, 255, 0.25)',
                  boxShadow: 'none',
                };
                dotClass = id === '01'
                  ? 'w-2.5 h-2.5 rounded-full bg-white transition-colors slab-dot'
                  : 'w-2.5 h-2.5 rounded-full bg-white/40 transition-colors slab-dot';
              } else {
                slabStyle = {
                  transform: `translateZ(${STACK_Z_EXPLODED[id]}px)${isActive ? ' scale(1.03)' : ''}`,
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? 'auto' : 'none',
                  borderColor: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.2)',
                  boxShadow: isActive ? '0 0 36px rgba(255, 255, 255, 0.16)' : 'none',
                };
                dotClass = isActive
                  ? 'w-2.5 h-2.5 rounded-full bg-white transition-colors slab-dot'
                  : 'w-2.5 h-2.5 rounded-full bg-white/30 transition-colors slab-dot';
              }

              return (
                <button
                  className={slab.baseClass}
                  data-layer={id}
                  key={id}
                  onClick={() => scrollToStage(Number(id))}
                  style={slabStyle}
                  type="button"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-label-sm text-label-sm text-white">{slab.label}</span>
                    <span className={dotClass} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {slab.tools.map((tool) => (
                      <span className={slab.toolClass} key={tool}>{tool}</span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Overlay: Stage 0 Prompt OR Active Layer Detail Panel */}
        <div className="relative z-10 max-w-[720px] mx-auto w-full min-h-[140px] flex items-end justify-center">
          {/* Stage 0 Prompt */}
          <div
            className={`panel-transition flex flex-col items-center gap-2 pb-2 text-center${isOverview ? '' : ' opacity-0 pointer-events-none translate-y-2'}`}
            id="overviewPrompt"
          >
            <span className="font-label-sm text-label-sm text-zinc-400 tracking-widest">SCROLL TO EXPLORE STACK</span>
            <span className="material-symbols-outlined text-white text-[20px] animate-bounce">keyboard_arrow_down</span>
          </div>

          {/* Active Layer Detail Panel (Stages 1-4) */}
          <div
            className={`panel-transition absolute inset-x-0 bottom-0 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-white/20 p-6 shadow-2xl${isOverview ? ' opacity-0 translate-y-4 pointer-events-none' : ''}`}
            id="layerPanel"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="font-label-sm text-label-sm text-zinc-400" id="panelCode">{panelLayer.code}</span>
                <h3 className="font-headline-md text-headline-md text-white space-font" id="panelTitle">{panelLayer.title}</h3>
                <p className="font-body-sm text-body-sm text-zinc-300 max-w-md" id="panelDesc">
                  {panelLayer.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 md:justify-end" id="panelTools">
                {panelLayer.tools.map((tool) => (
                  <span className="font-label-sm text-label-sm px-3 py-1.5 rounded bg-zinc-900 border border-white/20 text-white" key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Vertical Progress Indicator (Left Side of Sticky Viewport, 00-04) */}
        <aside aria-label="Stack layer navigation" className="absolute left-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-start gap-4">
          {STAGE_NUMBERS.map((dotStage, idx) => {
            const isActive = dotStage === stage;
            return (
              <button
                className="progress-dot group flex items-center gap-2.5 focus:outline-none"
                data-stage={dotStage}
                key={dotStage}
                onClick={() => scrollToStage(dotStage)}
                type="button"
              >
                <span
                  className={isActive
                    ? 'w-2 h-2 rounded-full bg-white transition-all'
                    : 'w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-white transition-all'}
                />
                <span
                  className={isActive
                    ? 'font-label-sm text-label-sm text-white transition-colors'
                    : 'font-label-sm text-label-sm text-zinc-500 group-hover:text-white transition-colors'}
                >
                  {STAGE_LABELS[idx]}
                </span>
              </button>
            );
          })}
        </aside>
        <span className="absolute top-6 right-6 z-20 font-label-sm text-label-sm text-zinc-400 tracking-widest">// TECH STACK</span>
      </div>

      {/* Snap-Align Spacers for Stages 01, 02, 03, 04 */}
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
      <div aria-hidden="true" className="h-screen w-full snap-start snap-always pointer-events-none" />
    </section>
  );
}
