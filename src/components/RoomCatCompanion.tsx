import { useEffect, useState } from 'react';
import { CompanionCatSvg, type CatActivity } from '../art/CompanionCatSvg';
import { useAppState } from '../context/AppStateContext';
import type { CatPersonalityId } from '../types/app';

const PERSONALITY_QUIPS: Record<CatPersonalityId, readonly string[]> = {
  playful: [
    'Meow! Let’s decorate!',
    '*pounces on a snowflake*',
    'Ho ho meow!',
    'Zoomies time!',
  ],
  sleepy: [
    'Purrr... so warm here.',
    '*curls up by the rug*',
    'Five more minutes...',
    'Cozy nap approved.',
  ],
  'snack-lover': [
    'Got any cookies?',
    'Smells like hot cocoa!',
    '*sniffs gingerbread*',
    'Treats make it festive!',
  ],
  'tree-guard': [
    'Tree status: sparkly!',
    'Watching the ornaments...',
    '*protects the presents*',
    'All cozy on my watch!',
  ],
};

function TinyHeartSvg({ fill, className }: { fill: string; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 17 C10 17 3 12.2 3 7.4 C3 5 4.9 3.5 7 3.5 C8.4 3.5 9.4 4.3 10 5.3 C10.6 4.3 11.6 3.5 13 3.5 C15.1 3.5 17 5 17 7.4 C17 12.2 10 17 10 17 Z"
        fill={fill}
        stroke="#4A2F27"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Animated roaming cat companion that walks, does playful zoomies, stretches,
 * naps with floating Zzzs, and hops with heart bursts when petted.
 */
export function RoomCatCompanion() {
  const { state, petCat } = useAppState();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: 26, bottom: 4 });
  const [moveDurationMs, setMoveDurationMs] = useState(2400);
  const [facingLeft, setFacingLeft] = useState(false);
  const [activity, setActivity] = useState<CatActivity>('idle');
  const [bubble, setBubble] = useState<string | null>(null);
  const [isHappy, setIsHappy] = useState(false);
  const [heartBurstKey, setHeartBurstKey] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setActivity('idle');
      return;
    }

    let settleTimer: number | null = null;
    const behaviorInterval = window.setInterval(() => {
      if (document.hidden) return;

      const roll = Math.random();
      const sleepyBias = state.cat.personality === 'sleepy' ? 0.34 : 0.16;
      const zoomBias = state.cat.personality === 'playful' ? 0.28 : 0.14;

      if (roll < sleepyBias) {
        // Cozy cat nap
        setActivity('napping');
        return;
      }

      if (roll < sleepyBias + 0.14) {
        // Big cozy stretch
        setActivity('stretching');
        if (settleTimer) window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => setActivity('idle'), 1500);
        return;
      }

      // Walk or playful zoomies to a new spot on the floor / snowy path
      const isZoom = roll > 1 - zoomBias;
      const duration = isZoom ? 1150 : 2400;
      setMoveDurationMs(duration);

      setPos((prev) => {
        const nextX = 10 + Math.floor(Math.random() * 68);
        const nextBottom = 2 + Math.floor(Math.random() * 12);
        if (Math.abs(nextX - prev.x) < 10) {
          setActivity('idle');
          return prev;
        }
        setFacingLeft(nextX < prev.x);
        setActivity(isZoom ? 'zoomies' : 'walking');
        if (settleTimer) window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => setActivity('idle'), duration);
        return { x: nextX, bottom: nextBottom };
      });
    }, 3600);

    return () => {
      window.clearInterval(behaviorInterval);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, [prefersReducedMotion, state.cat.personality]);

  useEffect(() => {
    if (!bubble) return;
    const timer = window.setTimeout(() => {
      setBubble(null);
      setIsHappy(false);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [bubble]);

  function handlePet() {
    petCat();
    const lines = PERSONALITY_QUIPS[state.cat.personality];
    const line = lines[state.cat.petCount % lines.length];
    setActivity('idle');
    setBubble(line);
    setIsHappy(true);
    setHeartBurstKey((k) => k + 1);
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-live="polite">
      <div
        className="absolute transition-[left,bottom] ease-in-out"
        style={{
          left: `${pos.x}%`,
          bottom: `${pos.bottom}%`,
          transitionDuration: `${moveDurationMs}ms`,
        }}
      >
        {/* Speech bubble on pet */}
        {bubble && (
          <div className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-cocoa bg-cream px-3 py-1 text-xs font-bold text-pine shadow-[0_2px_0_#4A2F27] animate-pop">
            {bubble}
          </div>
        )}

        {/* Floating Zzz while napping */}
        {activity === 'napping' && !bubble && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-0 font-display text-xs font-semibold text-pine animate-float-zzz"
          >
            zZz
          </div>
        )}

        {/* Heart burst on pet */}
        {heartBurstKey > 0 && isHappy && !prefersReducedMotion && (
          <div
            key={heartBurstKey}
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 inset-x-0 flex justify-center gap-1.5"
          >
            <TinyHeartSvg fill="#B3262E" className="h-4 w-4 animate-float-heart" />
            <TinyHeartSvg fill="#E8B04B" className="h-3.5 w-3.5 animate-float-heart" />
            <TinyHeartSvg fill="#B3262E" className="h-4 w-4 animate-float-heart" />
          </div>
        )}

        <button
          type="button"
          onClick={handlePet}
          aria-label={`Pet ${state.cat.name} the cat`}
          className={[
            'pointer-events-auto relative flex flex-col items-center cursor-pointer rounded-2xl focus-visible:ring-3 focus-visible:ring-gold',
            isHappy ? 'cat-hop' : '',
          ].join(' ')}
        >
          <CompanionCatSvg
            cat={state.cat}
            activity={activity}
            isHappy={isHappy}
            facingLeft={facingLeft}
            className="h-14 w-16 sm:h-18 sm:w-22 drop-shadow-[0_2px_0_rgba(74,47,39,0.4)]"
          />
          <span className="-mt-1 rounded-full bg-cream/95 px-2 py-0.5 text-[10px] font-bold text-pine border border-cocoa">
            {state.cat.name}
          </span>
        </button>
      </div>
    </div>
  );
}
