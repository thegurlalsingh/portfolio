import { useState } from 'react';

export function readPrefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// The original reads the media query once on load, so this intentionally does not subscribe.
export default function usePrefersReducedMotion() {
  const [prefersReducedMotion] = useState(readPrefersReducedMotion);
  return prefersReducedMotion;
}
