import { useEffect, useState } from 'react';
import { CompanionCatSvg } from '../art/CompanionCatSvg';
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
 * Animated roaming cat companion that wanders gently along the lower floor
 * or garden path of the active scene. Tapping pets the cat for a cozy reaction.
 */
export function RoomCatCompanion() {
  const { state, petCat } = useAppState();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [xPercent, setXPercent] = useState(28);
  const [facingLeft, setFacingLeft] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [isHappy, setIsHappy] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsWalking(false);
      return;
    }

    let walkStopTimer: number | null = null;
    const wanderInterval = window.setInterval(() => {
      if (document.hidden) return;
      setXPercent((prev) => {
        // Pick a gentle next spot along the floor (12% to 78%)
        const next = 12 + Math.floor(Math.random() * 66);
        if (Math.abs(next - prev) < 8) {
          setIsWalking(false);
          return prev;
        }
        setFacingLeft(next < prev);
        setIsWalking(true);
        if (walkStopTimer) window.clearTimeout(walkStopTimer);
        walkStopTimer = window.setTimeout(() => setIsWalking(false), 2500);
        return next;
      });
    }, 4600);

    return () => {
      window.clearInterval(wanderInterval);
      if (walkStopTimer) window.clearTimeout(walkStopTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!bubble) return;
    const timer = window.setTimeout(() => {
      setBubble(null);
      setIsHappy(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [bubble]);

  function handlePet() {
    petCat();
    const lines = PERSONALITY_QUIPS[state.cat.personality];
    const line = lines[state.cat.petCount % lines.length];
    setBubble(line);
    setIsHappy(true);
  }

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-[3%] z-20"
      aria-live="polite"
    >
      <div
        className="relative inline-block transition-[left] duration-[2500ms] ease-in-out"
        style={{ left: `${xPercent}%` }}
      >
        {bubble && (
          <div className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-cocoa bg-cream px-3 py-1 text-xs font-bold text-pine shadow-[0_2px_0_#4A2F27] animate-pop">
            {bubble}
          </div>
        )}

        <button
          type="button"
          onClick={handlePet}
          aria-label={`Pet ${state.cat.name} the cat`}
          className={[
            'pointer-events-auto relative flex flex-col items-center cursor-pointer rounded-2xl focus-visible:ring-3 focus-visible:ring-gold',
            isHappy ? 'animate-pop' : '',
          ].join(' ')}
        >
          <CompanionCatSvg
            cat={state.cat}
            isWalking={isWalking}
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
