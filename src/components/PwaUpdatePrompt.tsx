import { useRegisterSW } from 'virtual:pwa-register/react';
import { appName } from '../config/app';

export function PwaUpdatePrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  if (!offlineReady && !needRefresh) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-20 left-4 z-40 mx-auto max-w-md"
    >
      <div className="diorama-card bg-pine p-4 text-cream flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm">
          <p className="font-bold text-gold">
            {needRefresh ? 'Update available!' : 'Ready offline!'}
          </p>
          <p className="text-cream/95">
            {needRefresh
              ? `A fresh version of ${appName} is ready.`
              : `${appName} is saved for offline visits.`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {needRefresh && (
            <button
              type="button"
              onClick={() => updateServiceWorker(true)}
              className="diorama-btn bg-cranberry px-4 py-2 text-sm font-bold text-white cursor-pointer"
            >
              Update Now
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setOfflineReady(false);
              setNeedRefresh(false);
            }}
            className="diorama-btn bg-cream px-3.5 py-2 text-sm font-bold text-cocoa cursor-pointer"
          >
            {needRefresh ? 'Later' : 'OK'}
          </button>
        </div>
      </div>
    </div>
  );
}
