import { NavLink, Outlet } from 'react-router-dom';
import { AppLogoSvg } from '../art/AppLogoSvg';
import { appName } from '../config/app';
import { useAppState } from '../context/AppStateContext';
import { AmbientSoundPlayer } from './AmbientSoundPlayer';
import { DailyNoteWidget } from './DailyNoteWidget';
import {
  CalendarIcon,
  CardIcon,
  CloseIcon,
  GiftIcon,
  HomeIcon,
  SettingsIcon,
  SnowflakeIcon,
  SoundOffIcon,
  SoundOnIcon,
} from './NavIcons';
import { SnowfallOverlay } from './SnowfallOverlay';

const NAV_ITEMS = [
  { to: '/', label: 'Home', Icon: HomeIcon, end: true },
  { to: '/advent', label: 'Advent', Icon: CalendarIcon, end: false },
  { to: '/gifts', label: 'Gifts', Icon: GiftIcon, end: false },
  { to: '/card', label: 'Card', Icon: CardIcon, end: false },
  { to: '/settings', label: 'Settings', Icon: SettingsIcon, end: false },
] as const;

export function Layout() {
  const {
    state,
    storageWarning,
    dismissStorageWarning,
    saveError,
    dismissSaveError,
    devDateOverride,
    updateSettings,
  } = useAppState();

  return (
    <div className="min-h-dvh bg-cream text-cocoa flex flex-col">
      <SnowfallOverlay />
      <AmbientSoundPlayer />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-pine focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 bg-pine text-cream border-b-[2.5px] border-cocoa">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-3 sm:px-4 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <AppLogoSvg
              catHat={state.cosmetics.catHat}
              className="h-9 w-9 shrink-0"
            />
            <span className="font-display text-[18px] sm:text-[20px] font-semibold tracking-tight text-cream truncate">
              {appName}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                updateSettings({ soundEnabled: !state.settings.soundEnabled })
              }
              aria-pressed={state.settings.soundEnabled}
              aria-label={
                state.settings.soundEnabled
                  ? 'Turn cozy ambient sound off'
                  : 'Turn cozy ambient sound on'
              }
              title={state.settings.soundEnabled ? 'Sound on' : 'Sound off'}
              className={[
                'flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa transition-colors cursor-pointer',
                state.settings.soundEnabled
                  ? 'bg-gold text-cocoa'
                  : 'bg-pine text-cream/75',
              ].join(' ')}
            >
              {state.settings.soundEnabled ? (
                <SoundOnIcon className="h-5 w-5" />
              ) : (
                <SoundOffIcon className="h-5 w-5" />
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                updateSettings({ snowEnabled: !state.settings.snowEnabled })
              }
              aria-pressed={state.settings.snowEnabled}
              aria-label={
                state.settings.snowEnabled
                  ? 'Turn falling snow off'
                  : 'Turn falling snow on'
              }
              title={state.settings.snowEnabled ? 'Snow on' : 'Snow off'}
              className={[
                'flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa transition-colors cursor-pointer',
                state.settings.snowEnabled
                  ? 'bg-snow text-pine'
                  : 'bg-pine text-cream/75',
              ].join(' ')}
            >
              <SnowflakeIcon className="h-5 w-5" />
            </button>
            <span
              className="rounded-full bg-gold px-2.5 py-1 text-xs sm:text-sm font-bold text-cocoa border-2 border-cocoa"
              aria-label={`${state.openedDoors.length} of 24 advent doors opened`}
            >
              {state.openedDoors.length}/24
            </span>
          </div>
        </div>
        {import.meta.env.DEV && devDateOverride && (
          <div className="border-t-2 border-cocoa bg-cranberry px-4 py-1 text-center text-xs font-bold text-white">
            Dev Time-Travel Active: {devDateOverride}
          </div>
        )}
      </header>

      <DailyNoteWidget />

      {(storageWarning || saveError) && (
        <div
          role="alert"
          className="mx-auto mt-3 w-full max-w-2xl px-4 space-y-2"
        >
          {storageWarning && (
            <div className="diorama-card flex items-start justify-between gap-3 bg-snow px-4 py-3 text-sm text-cocoa">
              <p>{storageWarning}</p>
              <button
                type="button"
                onClick={dismissStorageWarning}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa cursor-pointer"
                aria-label="Dismiss storage notice"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          )}
          {saveError && (
            <div className="diorama-card flex items-start justify-between gap-3 bg-cranberry px-4 py-3 text-sm font-medium text-white">
              <p>{saveError}</p>
              <button
                type="button"
                onClick={dismissSaveError}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa cursor-pointer"
                aria-label="Dismiss save error"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-3 sm:px-4 pt-5 pb-24"
      >
        <Outlet />
      </main>

      <nav
        aria-label="Main navigation"
        className="fixed right-0 bottom-0 left-0 z-30 border-t-[2.5px] border-cocoa bg-cream/98"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-5 gap-1 px-1.5 py-1.5">
          {NAV_ITEMS.map(({ to, label, Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  [
                    'flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-bold transition-colors',
                    isActive
                      ? 'bg-pine text-cream border-2 border-cocoa shadow-[0_2px_0_#4A2F27]'
                      : 'text-cocoa hover:bg-snow/80',
                  ].join(' ')
                }
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
