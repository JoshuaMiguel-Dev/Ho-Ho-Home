import { format } from 'date-fns';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { DevTimeTravelPanel } from '../components/DevTimeTravelPanel';
import { InstallIcon } from '../components/NavIcons';
import { appName } from '../config/app';
import { useAppState } from '../context/AppStateContext';
import { MAX_IMPORT_BYTES, MAX_NAME_LENGTH } from '../schemas/storage';
import { exportAppState, parseImportJson } from '../utils/storage';

interface StatusMessage {
  kind: 'success' | 'error';
  text: string;
}

export function SettingsPage() {
  const {
    state,
    setName,
    updateSettings,
    replaceState,
    resetAll,
  } = useAppState();

  const [nameInput, setNameInput] = useState(state.name ?? '');
  const [nameStatus, setNameStatus] = useState<StatusMessage | null>(null);
  const [backupStatus, setBackupStatus] = useState<StatusMessage | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [showResetBox, setShowResetBox] = useState(false);
  const [resetConfirmText, setResetConfirmText] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleNameSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = setName(nameInput);
    if (!result.ok) {
      setNameStatus({
        kind: 'error',
        text: result.error ?? 'Please enter a valid name.',
      });
      return;
    }
    setNameInput(nameInput.trim());
    setNameStatus({ kind: 'success', text: 'Name updated!' });
  }

  function handleExport() {
    try {
      const json = exportAppState(state);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ho-ho-home-backup-${format(new Date(), 'yyyy-MM-dd')}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setBackupStatus({
        kind: 'success',
        text: 'Backup file downloaded! Keep it somewhere safe.',
      });
    } catch {
      setBackupStatus({
        kind: 'error',
        text: 'Could not create backup file.',
      });
    }
  }

  async function handleImportChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (file.size > MAX_IMPORT_BYTES) {
      setBackupStatus({
        kind: 'error',
        text: 'That file is too large (maximum size is 64 KB). Nothing was changed.',
      });
      return;
    }

    setIsImporting(true);
    try {
      const text = await file.text();
      const parsed = parseImportJson(text, file.size);
      if (!parsed.ok || !parsed.state) {
        setBackupStatus({
          kind: 'error',
          text: `${parsed.error ?? 'Invalid backup file.'} Nothing was changed.`,
        });
        return;
      }

      const saved = replaceState(parsed.state);
      if (!saved.ok) {
        setBackupStatus({
          kind: 'error',
          text: saved.error ?? 'Could not save imported progress.',
        });
        return;
      }

      setNameInput(parsed.state.name ?? '');
      setBackupStatus({
        kind: 'success',
        text: 'Progress restored from backup!',
      });
    } catch {
      setBackupStatus({
        kind: 'error',
        text: 'Could not read that file. Nothing was changed.',
      });
    } finally {
      setIsImporting(false);
    }
  }

  const canConfirmReset = resetConfirmText.trim() === 'RESET';

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-[28px] font-semibold text-pine">Settings</h1>
        <p className="mt-1 text-base text-cocoa">
          Personalize {appName}, back up your room, or manage your local data.
        </p>
      </div>

      {/* Name settings */}
      <form
        onSubmit={handleNameSubmit}
        noValidate
        className="diorama-card bg-snow p-5 space-y-3"
      >
        <h2 className="text-[20px] font-semibold text-pine">Your Name</h2>
        <div>
          <label
            htmlFor="settings-name"
            className="block text-sm font-bold text-cocoa"
          >
            Shown in your home greeting (1–{MAX_NAME_LENGTH} characters)
          </label>
          <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
            <input
              id="settings-name"
              type="text"
              maxLength={MAX_NAME_LENGTH}
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (nameStatus) setNameStatus(null);
              }}
              className="min-h-[46px] flex-1 rounded-xl border-[2.5px] border-cocoa bg-cream px-3.5 py-2 text-base text-cocoa"
            />
            <button
              type="submit"
              className="diorama-btn bg-cranberry px-5 py-2 text-sm font-bold text-white cursor-pointer"
            >
              Save Name
            </button>
          </div>
          {nameStatus && (
            <p
              role={nameStatus.kind === 'error' ? 'alert' : 'status'}
              className={[
                'mt-2 text-sm font-bold',
                nameStatus.kind === 'error' ? 'text-cranberry' : 'text-pine',
              ].join(' ')}
            >
              {nameStatus.text}
            </p>
          )}
        </div>
      </form>

      {/* Cozy Toggles */}
      <section className="diorama-card bg-cream p-5 space-y-4">
        <h2 className="text-[20px] font-semibold text-pine">Cozy Options</h2>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p id="snow-toggle-label" className="font-bold text-cocoa">
              Falling snow
            </p>
            <p className="text-sm text-cocoa/80">
              Gentle snow across the screen (automatically off with reduced motion).
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.snowEnabled}
            aria-labelledby="snow-toggle-label"
            onClick={() =>
              updateSettings({ snowEnabled: !state.settings.snowEnabled })
            }
            className={[
              'relative inline-flex h-11 w-18 shrink-0 items-center rounded-full border-[2.5px] border-cocoa p-1 transition-colors cursor-pointer',
              state.settings.snowEnabled ? 'bg-pine' : 'bg-snow',
            ].join(' ')}
          >
            <span
              className={[
                'inline-block h-7 w-7 rounded-full border-2 border-cocoa bg-cream transition-transform',
                state.settings.snowEnabled ? 'translate-x-7' : 'translate-x-0',
              ].join(' ')}
            />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 border-t-2 border-cocoa/15 pt-4">
          <div>
            <p id="sound-toggle-label" className="font-bold text-cocoa">
              Cozy ambient sound
            </p>
            <p className="text-sm text-cocoa/80">
              Soft synthesized hearth warmth &amp; winter chimes (Web Audio API, 100% local).
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.soundEnabled}
            aria-labelledby="sound-toggle-label"
            onClick={() =>
              updateSettings({ soundEnabled: !state.settings.soundEnabled })
            }
            className={[
              'relative inline-flex h-11 w-18 shrink-0 items-center rounded-full border-[2.5px] border-cocoa p-1 transition-colors cursor-pointer',
              state.settings.soundEnabled ? 'bg-pine' : 'bg-snow',
            ].join(' ')}
          >
            <span
              className={[
                'inline-block h-7 w-7 rounded-full border-2 border-cocoa bg-cream transition-transform',
                state.settings.soundEnabled ? 'translate-x-7' : 'translate-x-0',
              ].join(' ')}
            />
          </button>
        </div>
      </section>

      {/* Install PWA link */}
      <section className="diorama-card bg-snow p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold text-pine">
            Install on Your Phone
          </h2>
          <p className="mt-0.5 text-sm text-cocoa">
            Add {appName} to your home screen for full-screen offline use.
          </p>
        </div>
        <Link
          to="/install"
          className="diorama-btn inline-flex items-center gap-2 bg-pine px-4 py-2 text-sm font-bold text-cream"
        >
          <InstallIcon className="h-4 w-4 text-gold" />
          <span>Install Guide</span>
        </Link>
      </section>

      {/* Export / Import Backup */}
      <section className="diorama-card bg-cream p-5 space-y-3">
        <h2 className="text-[20px] font-semibold text-pine">
          Backup &amp; Restore
        </h2>
        <p className="text-sm text-cocoa">
          Export your room and opened doors as a JSON file, or restore a previous backup.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="diorama-btn bg-pine px-5 py-2 text-sm font-bold text-cream cursor-pointer"
          >
            Export JSON Backup
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportChange}
            className="sr-only"
            aria-label="Import backup JSON file"
          />
          <button
            type="button"
            disabled={isImporting}
            onClick={() => fileInputRef.current?.click()}
            className="diorama-btn bg-snow px-5 py-2 text-sm font-bold text-cocoa cursor-pointer disabled:opacity-60"
          >
            {isImporting ? 'Checking file...' : 'Import JSON Backup'}
          </button>
        </div>

        {backupStatus && (
          <p
            role={backupStatus.kind === 'error' ? 'alert' : 'status'}
            className={[
              'text-sm font-bold',
              backupStatus.kind === 'error' ? 'text-cranberry' : 'text-pine',
            ].join(' ')}
          >
            {backupStatus.text}
          </p>
        )}
      </section>

      {/* Plain-language Privacy Note */}
      <section className="diorama-card bg-snow p-5 space-y-2">
        <h2 className="text-[20px] font-semibold text-pine">Privacy</h2>
        <p className="text-sm text-cocoa">
          Everything in {appName} is stored locally in this browser on this device.
          There are no accounts, no cloud sync, no analytics, and no tracking.
          Clearing your browser data deletes your progress, so use{' '}
          <strong>Export JSON Backup</strong> above whenever you want a safe copy.
        </p>
      </section>

      {/* Start Over with typed RESET confirmation */}
      <section className="diorama-card bg-cream p-5 space-y-3">
        <h2 className="text-[20px] font-semibold text-cranberry">Start Over</h2>
        <p className="text-sm text-cocoa">
          Clear your name, opened doors, and room layout on this device.
        </p>

        {!showResetBox ? (
          <button
            type="button"
            onClick={() => setShowResetBox(true)}
            className="diorama-btn bg-cranberry px-5 py-2 text-sm font-bold text-white cursor-pointer"
          >
            Start Over...
          </button>
        ) : (
          <div className="rounded-xl border-2 border-cranberry bg-snow p-4 space-y-3">
            <label
              htmlFor="reset-confirm-input"
              className="block text-sm font-bold text-cocoa"
            >
              Type <span className="font-mono text-cranberry">RESET</span> to confirm erasing all progress:
            </label>
            <input
              id="reset-confirm-input"
              type="text"
              autoComplete="off"
              value={resetConfirmText}
              onChange={(e) => setResetConfirmText(e.target.value)}
              placeholder="RESET"
              className="min-h-[46px] w-full rounded-xl border-[2.5px] border-cocoa bg-cream px-3.5 py-2 text-base text-cocoa"
            />
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={!canConfirmReset}
                onClick={resetAll}
                className="diorama-btn bg-cranberry px-5 py-2 text-sm font-bold text-white cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                Erase Everything
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetBox(false);
                  setResetConfirmText('');
                }}
                className="diorama-btn bg-cream px-5 py-2 text-sm font-bold text-cocoa cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Development-only hidden time-travel panel */}
      {import.meta.env.DEV && <DevTimeTravelPanel />}
    </section>
  );
}
