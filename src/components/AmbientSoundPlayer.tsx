import { useEffect } from 'react';
import { useAppState } from '../context/AppStateContext';
import { cozyAmbientEngine } from '../utils/ambientSound';

/**
 * Synchronizes the saved soundEnabled setting with the Web Audio engine,
 * resuming cleanly on the first user gesture if autoplay was initially paused.
 */
export function AmbientSoundPlayer() {
  const { state } = useAppState();
  const enabled = state.settings.soundEnabled;

  useEffect(() => {
    if (!enabled) {
      cozyAmbientEngine.stop();
      return;
    }

    cozyAmbientEngine.start();

    function ensureStartedOnGesture() {
      cozyAmbientEngine.start();
    }

    window.addEventListener('pointerdown', ensureStartedOnGesture, { once: true });
    window.addEventListener('keydown', ensureStartedOnGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', ensureStartedOnGesture);
      window.removeEventListener('keydown', ensureStartedOnGesture);
      cozyAmbientEngine.stop();
    };
  }, [enabled]);

  return null;
}
