import { NavLink, Outlet, useLocation } from 'react-router-dom';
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
  const { pathname } = useLocation();
  const isHome = pathname === '/';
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
    <div className="h-dvh w-full overflow-hidden bg-cream text-cocoa flex flex-col">
      <SnowfallOverlay />
      <AmbientSoundPlayer />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-pine focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>

      <header className="shrink-0 z-30 bg-pine text-cream border-b-[2.5px] border-cocoa">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-3 sm:px-4 py-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <AppLogoSvg
              catHat={state.cosmetics.catHat}
              className="h-8 w-8 sm:h-9 sm:w-9 shrink-0"
            />
            <span className="font-display text-[17px] sm:text-[20px] font-semibold tracking-tight text-cream truncate">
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
                'flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-cocoa transition-colors cursor-pointer',
                state.settings.soundEnabled
                  ? 'bg-gold text-cocoa'
                  : 'bg-pine text-cream/75',
              ].join(' ')}
            >
              {state.settings.soundEnabled ? (
                <SoundOnIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              ) : (
                <SoundOffIcon className="h-4 w-4 sm:h-5 sm:w-5" />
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
                'flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-cocoa transition-colors cursor-pointer',
                state.settings.snowEnabled
                  ? 'bg-snow text-pine'
                  : 'bg-pine text-cream/75',
              ].join(' ')}
            >
              <SnowflakeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <span
              className="rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-cocoa border-2 border-cocoa"
              aria-label={`${state.openedDoors.length} of 24 advent doors opened`}
            >
              {state.openedDoors.length}/24
            </span>
          </div>
        </div>
        {import.meta.env.DEV && devDateOverride && (
          <div className="border-t-2 border-cocoa bg-cranberry px-4 py-0.5 text-center text-[11px] font-bold text-white">
            Dev Time-Travel Active: {devDateOverride}
          </div>
        )}
      </header>

      <div className="shrink-0 z-20">
        <DailyNoteWidget />

        {(storageWarning || saveError) && (
          <div
            role="alert"
            className="mx-auto mt-1.5 w-full max-w-3xl px-3 sm:px-4 space-y-1.5"
          >
            {storageWarning && (
              <div className="diorama-card flex items-center justify-between gap-2 bg-snow px-3 py-2 text-xs text-cocoa">
                <p>{storageWarning}</p>
                <button
                  type="button"
                  onClick={dismissStorageWarning}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa cursor-pointer"
                  aria-label="Dismiss storage notice"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            )}
            {saveError && (
              <div className="diorama-card flex items-center justify-between gap-2 bg-cranberry px-3 py-2 text-xs font-medium text-white">
                <p>{saveError}</p>
                <button
                  type="button"
                  onClick={dismissSaveError}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa cursor-pointer"
                  aria-label="Dismiss save error"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {isHome ? (
        <main
          id="main-content"
          className="relative mx-auto flex w-full max-w-3xl flex-1 min-h-0 flex-col overflow-hidden px-2.5 sm:px-4 py-1.5"
        >
          <Outlet />
        </main>
      ) : (
        <main
          id="main-content"
          className="studio-scroll relative flex-1 min-h-0 overflow-y-auto overscroll-contain"
        >
          <div className="mx-auto w-full max-w-3xl px-3 sm:px-4 pt-3 pb-6">
            <Outlet />
          </div>
        </main>
      )}

      <nav
        aria-label="Main navigation"
        className="shrink-0 z-30 border-t-[2.5px] border-cocoa bg-cream"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-5 gap-1 px-1.5 py-1">
          {NAV_ITEMS.map(({ to, label, Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  [
                    'flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-bold transition-colors',
                    isActive
                      ? 'bg-pine text-cream border-2 border-cocoa shadow-[0_2px_0_#4A2F27]'
                      : 'text-cocoa hover:bg-snow/80',
                  ].join(' ')
                }
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
