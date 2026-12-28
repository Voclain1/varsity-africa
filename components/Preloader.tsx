'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Logo preloader switch.
 * Set to false (or delete this component + its line in app/layout.tsx) to
 * remove the preloader entirely — e.g. if it ever conflicts with ad slots
 * after monetisation. Nothing else depends on it.
 */
export const PRELOADER_ENABLED = true;

const MIN_INITIAL_MS = 500; // shortest time the logo shows on first load
const MAX_INITIAL_MS = 1400; // never block longer than this, loaded or not
const MIN_ROUTE_MS = 400; // shortest time on a route transition
const SAFETY_MS = 2500; // force-hide if a navigation never completes
const FADE_MS = 320;

type Phase = 'visible' | 'fading' | 'gone';

export default function Preloader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>(PRELOADER_ENABLED ? 'visible' : 'gone');
  const shownAt = useRef<number>(Date.now());
  const firstRender = useRef(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const hide = (minMs: number) => {
    const wait = Math.max(0, minMs - (Date.now() - shownAt.current));
    later(() => {
      setPhase('fading');
      later(() => setPhase('gone'), FADE_MS);
    }, wait);
  };

  // Initial load: fade once the page has loaded, within min/max bounds.
  useEffect(() => {
    if (!PRELOADER_ENABLED) return;
    shownAt.current = Date.now();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      hide(0);
      return clearTimers;
    }
    if (document.readyState === 'complete') hide(MIN_INITIAL_MS);
    else window.addEventListener('load', () => hide(MIN_INITIAL_MS), { once: true });
    later(() => hide(0), MAX_INITIAL_MS);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Route transitions: show on internal link click, hide when the new
  // pathname renders (loading.tsx skeletons sit underneath meanwhile).
  useEffect(() => {
    if (!PRELOADER_ENABLED) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // hash / same page
      clearTimers();
      shownAt.current = Date.now();
      setPhase('visible');
      later(() => hide(0), SAFETY_MS);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!PRELOADER_ENABLED || firstRender.current) {
      firstRender.current = false;
      return;
    }
    hide(MIN_ROUTE_MS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (!PRELOADER_ENABLED || phase === 'gone') return null;
  return (
    <div className={`preloader${phase === 'fading' ? ' is-fading' : ''}`} aria-hidden="true" role="presentation">
      {/* Logo icon only — no wordmark, no text (Voclain, 28 Dec 2026). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" width={96} height={96} fetchPriority="high" />
    </div>
  );
}
