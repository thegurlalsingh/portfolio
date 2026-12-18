import { useEffect, useMemo, useRef, useState } from 'react';

const DOMINO_COUNT = 16;
const FADE_DELAY = 2350;

function buildDelays() {
  const delays = [];
  let cumulativeDelay = 0.22; // initial beat before first domino tips
  for (let i = 0; i < DOMINO_COUNT; i++) {
    delays.push(cumulativeDelay.toFixed(3));
    // Accelerating domino chain reaction: step shrinks from ~140ms down to ~42ms
    const progress = i / (DOMINO_COUNT - 1);
    const step = 0.14 - progress * 0.098;
    cumulativeDelay += step;
  }
  return delays;
}

export default function DominoOverlay({ runToken, onComplete, prefersReducedMotion }) {
  const rowRef = useRef(null);
  const [faded, setFaded] = useState(prefersReducedMotion);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const delays = useMemo(buildDelays, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setFaded(true);
      onCompleteRef.current?.();
      return undefined;
    }

    const row = rowRef.current;
    if (!row) return undefined;

    setFaded(false);

    const blocks = row.querySelectorAll('.domino-block');
    blocks.forEach((block) => block.classList.remove('domino-falling'));

    // Trigger cascade on next frame, mirroring the original overlay's rebuild.
    const frame = requestAnimationFrame(() => {
      blocks.forEach((block) => block.classList.add('domino-falling'));
    });

    const timer = setTimeout(() => {
      setFaded(true);
      onCompleteRef.current?.();
    }, FADE_DELAY);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [runToken, prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-[#000000] flex items-center justify-center overflow-hidden${faded ? ' domino-fade-out' : ''}`}
      id="dominoOverlay"
    >
      <div className="flex items-end justify-center gap-3 sm:gap-4 px-6" id="dominoRow" ref={rowRef}>
        {delays.map((delay, index) => (
          <div
            className="domino-block domino-falling"
            key={index}
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </div>
    </div>
  );
}
