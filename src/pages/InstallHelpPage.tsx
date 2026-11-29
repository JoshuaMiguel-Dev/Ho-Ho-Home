import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLogoSvg } from '../art/AppLogoSvg';
import { InstallIcon } from '../components/NavIcons';
import { appName } from '../config/app';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallHelpPage() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installNote, setInstallNote] = useState<string | null>(null);

  useEffect(() => {
    function handleBeforeInstallPrompt(event: Event) {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () =>
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt,
      );
  }, []);

  async function handlePromptInstall() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setInstallNote(
      choice.outcome === 'accepted'
        ? `Ho ho! ${appName} is being added to your home screen.`
        : 'No worries—you can install it anytime from your browser menu.',
    );
  }

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <AppLogoSvg className="h-14 w-14 shrink-0" />
        <div>
          <h1 className="text-[28px] font-semibold text-pine">
            Install {appName}
          </h1>
          <p className="text-base text-cocoa">
            Add it to your phone home screen so it opens full-screen and works offline.
          </p>
        </div>
      </div>

      {deferredPrompt && (
        <div className="diorama-card bg-pine p-4 text-cream flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium">
            Your browser supports one-tap install right now.
          </p>
          <button
            type="button"
            onClick={handlePromptInstall}
            className="diorama-btn inline-flex items-center gap-2 bg-cranberry px-5 py-2 text-sm font-bold text-white cursor-pointer"
          >
            <InstallIcon className="h-4 w-4 text-gold" />
            <span>Install {appName}</span>
          </button>
        </div>
      )}

      {installNote && (
        <p role="status" className="diorama-card bg-snow p-4 text-sm font-bold text-pine">
          {installNote}
        </p>
      )}

      <article className="diorama-card bg-snow p-5 space-y-2.5">
        <h2 className="text-[20px] font-semibold text-pine">
          Android (Chrome)
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5 text-base text-cocoa">
          <li>Open {appName} in <strong>Chrome</strong>.</li>
          <li>Tap the <strong>three-dot menu</strong> in the top-right corner.</li>
          <li>Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.</li>
          <li>Tap <strong>Install</strong> to place the Santa-cat icon on your home screen.</li>
        </ol>
      </article>

      <article className="diorama-card bg-cream p-5 space-y-2.5">
        <h2 className="text-[20px] font-semibold text-pine">
          iPhone &amp; iPad (Safari)
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5 text-base text-cocoa">
          <li>Open {appName} in <strong>Safari</strong> (other iOS browsers cannot install web apps).</li>
          <li>Tap the <strong>Share</strong> button (the square with an up arrow) at the bottom of Safari.</li>
          <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
          <li>Confirm the name shows <strong>{appName}</strong>, then tap <strong>Add</strong>.</li>
        </ol>
      </article>

      <div className="diorama-card bg-snow p-4 text-sm text-cocoa">
        <p>
          <strong>Good to know:</strong> Your room and opened doors stay saved in
          the app you install. Use <strong>Settings → Export JSON Backup</strong>{' '}
          if you ever switch browsers or phones.
        </p>
      </div>

      <Link
        to="/settings"
        className="diorama-btn inline-flex items-center justify-center bg-cream px-5 py-2.5 text-sm font-bold text-cocoa"
      >
        Back to Settings
      </Link>
    </section>
  );
}
