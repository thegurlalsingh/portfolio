import { useCallback, useEffect, useRef, useState } from 'react';
import TicTacToeGame from './TicTacToeGame.jsx';

const FINAL_PHRASE = 'GURLAL\nSINGH';
const POSSIBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*_+-=[]{}|;:<>?';

function createParticleField(canvas, heroSection, getTttContainer) {
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = heroSection.clientWidth);
  let height = (canvas.height = heroSection.clientHeight);
  const mouse = { x: -1000, y: -1000, radius: 140 };
  let particles = [];
  let rafId = 0;

  class Particle {
    constructor(originX, originY) {
      this.originX = originX;
      this.originY = originY;
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 4;
      this.vy = (Math.random() - 0.5) * 4;
      this.size = Math.random() * 2 + 1;
      this.color = Math.random() > 0.78 ? '#d4d4d8' : '#ffffff';
      this.friction = 0.88;
      this.spring = 0.04;
    }

    update() {
      const dx = this.originX - this.x;
      const dy = this.originY - this.y;
      this.vx += dx * this.spring;
      this.vy += dy * this.spring;

      const mdx = this.x - mouse.x;
      const mdy = this.y - mouse.y;
      const dist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        const angle = Math.atan2(mdy, mdx);
        this.vx += Math.cos(angle) * force * 15;
        this.vy += Math.sin(angle) * force * 15;
      }

      this.vx *= this.friction;
      this.vy *= this.friction;
      this.x += this.vx;
      this.y += this.vy;
    }

    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const particleCount = Math.min(600, Math.floor(width / 3));
    const cx = width / 2;
    const cy = height / 2;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * (width * 0.4);
      const ox = cx + Math.cos(angle) * radius * (Math.random() > 0.4 ? 1 : 0.4);
      const oy = cy + Math.sin(angle) * (radius * 0.3);
      particles.push(new Particle(ox, oy));
    }
  }

  function surge() {
    const cx = width / 2;
    const cy = height / 2;
    particles.forEach((p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const force = 26 + Math.random() * 24;
      p.vx += (dx / dist) * force;
      p.vy += (dy / dist) * force;
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 3) {
      for (let j = i + 1; j < particles.length; j += 6) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 60) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.14 - dist / 430})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    rafId = requestAnimationFrame(animate);
  }

  function handleResize() {
    width = canvas.width = heroSection.clientWidth;
    height = canvas.height = heroSection.clientHeight;
    initParticles();
  }

  function handleMouseMove(e) {
    const rect = heroSection.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }

  function handleMouseLeave() {
    mouse.x = -1000;
    mouse.y = -1000;
  }

  function handleClick(e) {
    const ttt = getTttContainer();
    if (e.target.closest('#tttContainer') && ttt && ttt.classList.contains('ttt-active')) {
      return;
    }
    const rect = heroSection.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    particles.forEach((p) => {
      const dx = p.x - clickX;
      const dy = p.y - clickY;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const force = 300 / dist;
      p.vx += (dx / dist) * force;
      p.vy += (dy / dist) * force;
    });
  }

  initParticles();
  animate();

  window.addEventListener('resize', handleResize);
  heroSection.addEventListener('mousemove', handleMouseMove);
  heroSection.addEventListener('mouseleave', handleMouseLeave);
  heroSection.addEventListener('click', handleClick);

  return {
    surge,
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      heroSection.removeEventListener('mousemove', handleMouseMove);
      heroSection.removeEventListener('mouseleave', handleMouseLeave);
      heroSection.removeEventListener('click', handleClick);
    },
  };
}

export default function HeroSection({
  apiRef,
  prefersReducedMotion,
  onReplayTransition,
  isVisible,
  onScrollTo,
}) {
  const heroSectionRef = useRef(null);
  const heroGlowRef = useRef(null);
  const decryptTargetRef = useRef(null);
  const canvasRef = useRef(null);
  const speedSliderRef = useRef(null);
  const tttContainerRef = useRef(null);
  const surgeRef = useRef(() => {});
  const decryptIntervalRef = useRef(null);
  const transitionTimeoutRef = useRef(null);

  const [heroCrazyExit, setHeroCrazyExit] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);

  const runDecryption = useCallback(() => {
    const decryptTarget = decryptTargetRef.current;
    if (!decryptTarget) return;

    if (prefersReducedMotion) {
      decryptTarget.innerHTML = 'GURLAL<br/>SINGH';
      return;
    }

    clearInterval(decryptIntervalRef.current);
    let iteration = 0;
    const val = speedSliderRef.current ? Number(speedSliderRef.current.value) : 25;
    // Map 1 (Slow) -> 120ms, 25 (Initial deliberate) -> 95ms, 100 (Fast) -> 18ms
    const intervalMs = Math.round(120 - ((val - 1) / 99) * 102);

    decryptIntervalRef.current = setInterval(() => {
      const decoded = FINAL_PHRASE.split('')
        .map((char, index) => {
          if (char === '\n') return '<br/>';
          if (index < iteration) {
            return FINAL_PHRASE[index];
          }
          return POSSIBLE_CHARS[Math.floor(Math.random() * POSSIBLE_CHARS.length)];
        })
        .join('');

      decryptTarget.innerHTML = decoded;

      if (iteration >= FINAL_PHRASE.length) {
        clearInterval(decryptIntervalRef.current);
        decryptTarget.innerHTML = 'GURLAL<br/>SINGH';
      }
      iteration += 1 / 3;
    }, intervalMs);
  }, [prefersReducedMotion]);

  // Expose decryption to the opening overlay, which triggers it after the domino cascade.
  useEffect(() => {
    apiRef.current = {
      runDecryption,
      surgeParticles: () => surgeRef.current(),
    };
    return () => {
      apiRef.current = null;
    };
  }, [apiRef, runDecryption]);

  useEffect(() => {
    if (prefersReducedMotion) {
      runDecryption();
    }
    return () => {
      clearInterval(decryptIntervalRef.current);
    };
  }, [prefersReducedMotion, runDecryption]);

  // Mouse-tracking radial glow + interactive particle magnetic assembly.
  useEffect(() => {
    const heroSection = heroSectionRef.current;
    const heroGlow = heroGlowRef.current;
    const canvas = canvasRef.current;
    if (!heroSection || prefersReducedMotion) return undefined;

    let glowHandler;
    if (heroGlow) {
      glowHandler = (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        heroGlow.style.background = `radial-gradient(600px circle at ${x}% ${y}%, rgba(255, 255, 255, 0.10), transparent 65%)`;
      };
      heroSection.addEventListener('mousemove', glowHandler);
    }

    let field = null;
    if (canvas) {
      field = createParticleField(canvas, heroSection, () => tttContainerRef.current);
      surgeRef.current = field.surge;
    }

    return () => {
      if (glowHandler) heroSection.removeEventListener('mousemove', glowHandler);
      if (field) field.destroy();
      surgeRef.current = () => {};
    };
  }, [prefersReducedMotion]);

  useEffect(() => () => {
    clearTimeout(transitionTimeoutRef.current);
  }, []);

  function enterGameMode() {
    if (!heroSectionRef.current || !tttContainerRef.current) return;
    clearTimeout(transitionTimeoutRef.current);
    surgeRef.current();
    setHeroCrazyExit(true);

    transitionTimeoutRef.current = setTimeout(() => {
      setGameOpen(true);
    }, prefersReducedMotion ? 50 : 420);
  }

  function exitGameMode() {
    if (!heroSectionRef.current || !tttContainerRef.current) return;
    clearTimeout(transitionTimeoutRef.current);
    surgeRef.current();
    setGameOpen(false);

    transitionTimeoutRef.current = setTimeout(() => {
      setHeroCrazyExit(false);
    }, prefersReducedMotion ? 50 : 320);
  }

  return (
    <section
      className={`screen-section relative flex flex-col justify-center items-center px-6 overflow-hidden${isVisible ? ' is-visible' : ''}${heroCrazyExit ? ' hero-crazy-exit' : ''}`}
      data-screen="01"
      id="screen-01"
      ref={heroSectionRef}
    >
      {/* Interactive Physics Particle Field Canvas */}
      <canvas className="absolute inset-0 z-0 cursor-crosshair" height="1024" id="particleCanvas" ref={canvasRef} width="1280" />

      {/* Interactive Mouse-Tracking Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        id="hero-glow"
        ref={heroGlowRef}
        style={{ background: 'radial-gradient(600px at 0.3125% 75.9766%, rgba(255, 255, 255, 0.1), transparent 65%)' }}
      />

      {/* Hero Portfolio Content */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto text-center flex flex-col items-center pointer-events-none" id="heroContent">
        <div className="inline-flex flex-col items-stretch max-w-full">
          <div className="hero-piece hero-piece-pill pointer-events-auto w-full flex flex-wrap items-center justify-between gap-4 mb-6">
            <button
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-black/60 backdrop-blur-sm text-label-sm text-on-surface-variant hover:text-white hover:border-white/50 transition-all duration-200 active:scale-95 space-font"
              id="replayDecryptBtn"
              onClick={onReplayTransition}
              type="button"
            >
              <span className="material-symbols-outlined text-xs" data-icon="refresh">refresh</span>
              <span>Review transition again</span>
            </button>
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-white/20 bg-black/60 backdrop-blur-sm space-font">
              <label className="text-[11px] uppercase tracking-[0.08em] text-zinc-300 font-medium whitespace-nowrap" htmlFor="decryptSpeedSlider">Decryption Speed</label>
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">Slow</span>
              <input
                aria-label="Decryption Speed"
                className="decrypt-slider w-24 sm:w-28 cursor-pointer"
                defaultValue="25"
                id="decryptSpeedSlider"
                max="100"
                min="1"
                ref={speedSliderRef}
                type="range"
              />
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">Fast</span>
            </div>
          </div>
          <h1
            className="hero-piece hero-piece-title syne-font text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.35)] leading-[0.95]"
            id="decryptTarget"
            ref={decryptTargetRef}
          >
            GURLAL<br />SINGH
          </h1>
        </div>
        <p className="hero-piece hero-piece-sub mt-6 font-body-md md:font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-xl space-font">
          Creative Engineer &amp; Interface Architect
        </p>
        <div className="hero-piece hero-piece-actions mt-8 flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
          <a
            className="nav-scroll-trigger inline-flex items-center gap-2 bg-white text-black hover:bg-zinc-200 text-label-lg px-6 py-3 rounded-lg transition-all duration-200 active:scale-95 shadow-[0_0_24px_rgba(255,255,255,0.25)] space-font"
            data-target="screen-about"
            href="#screen-about"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('screen-about');
            }}
          >
            <span>Scroll Portfolio</span>
            <span className="material-symbols-outlined text-base" data-icon="arrow_downward">arrow_downward</span>
          </a>
          <button
            className="inline-flex items-center gap-2 border border-white/40 bg-black/50 backdrop-blur-sm text-white hover:border-white hover:bg-white/10 text-label-lg px-6 py-3 rounded-lg transition-all duration-200 active:scale-95 space-font"
            id="playGameBtn"
            onClick={enterGameMode}
            type="button"
          >
            <span>Let's Play a Game</span>
            <span className="material-symbols-outlined text-base" data-icon="sports_esports">sports_esports</span>
          </button>
        </div>
      </div>

      {/* Scroll Cue */}
      {/* Integrated Tic-Tac-Toe Game Overlay */}
      <TicTacToeGame containerRef={tttContainerRef} isActive={gameOpen} onBack={exitGameMode} />
    </section>
  );
}
