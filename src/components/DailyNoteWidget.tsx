import { format } from 'date-fns';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getDailyNoteForDate } from '../content/dailyNotes';
import { useAppState } from '../context/AppStateContext';
import { getStreakSummary } from '../utils/streak';
import { CloseIcon, SparkleIcon } from './NavIcons';

function EnvelopeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="7"
        width="26"
        height="18"
        rx="4"
        fill="#FFF8EC"
        stroke="#4A2F27"
        strokeWidth="2.5"
      />
      <path
        d="M4.5 9L16 17.5L27.5 9"
        stroke="#4A2F27"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="16"
        cy="17"
        r="3.2"
        fill="#B3262E"
        stroke="#4A2F27"
        strokeWidth="2"
      />
    </svg>
  );
}

/**
 * Floating "Daily Note Waiting" notification pop-up + paper-letter modal.
 * Opening today's note displays the daily living/motivation message and
 * automatically lights today's bulb on the Christmas Light Streak.
 */
export function DailyNoteWidget() {
  const { state, now, openDailyNote } = useAppState();
  const [modalOpen, setModalOpen] = useState(false);
  const [dismissedBannerForKey, setDismissedBannerForKey] = useState<
    string | null
  >(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const summary = useMemo(
    () => getStreakSummary(state.streak, now),
    [state.streak, now],
  );
  const note = useMemo(() => getDailyNoteForDate(now), [now]);
  const formattedToday = useMemo(() => format(now, 'MMMM d, yyyy'), [now]);

  useEffect(() => {
    if (!modalOpen) return;
    closeBtnRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setModalOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  function handleOpenNote() {
    openDailyNote();
    setModalOpen(true);
  }

  const showWaitingPopup =
    summary.noteWaitingToday &&
    !modalOpen &&
    dismissedBannerForKey !== summary.todayKey;

  return (
    <>
      {showWaitingPopup && (
        <div
          role="region"
          aria-label="Daily note notification"
          className="mx-auto mt-3 w-full max-w-3xl px-3 sm:px-4"
        >
          <div className="diorama-card animate-nudge bg-cranberry px-4 py-3 text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <EnvelopeIcon className="h-10 w-10" />
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-gold border-2 border-cocoa"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold leading-tight text-white">
                  Your Daily Note is waiting!
                </p>
                <p className="text-xs text-white/95">
                  Open today’s warm note &amp; light up today’s Christmas bulb.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleOpenNote}
                className="diorama-btn bg-gold px-4 py-1.5 text-xs font-bold text-cocoa cursor-pointer"
              >
                Open Note
              </button>
              <button
                type="button"
                onClick={() => setDismissedBannerForKey(summary.todayKey)}
                aria-label="Remind me later"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/55 px-4 py-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="daily-note-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="diorama-card animate-door-reveal relative w-full max-w-md bg-cream p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close daily note"
              className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa bg-snow text-cocoa cursor-pointer"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-pine px-3.5 py-1 text-xs font-bold text-gold border-2 border-cocoa">
              <SparkleIcon className="h-3.5 w-3.5" />
              <span>Daily Note · {formattedToday}</span>
            </div>

            <div className="mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-cocoa bg-snow">
              <EnvelopeIcon className="h-11 w-11" />
            </div>

            <h2
              id="daily-note-title"
              className="mt-3 text-[24px] font-semibold text-pine"
            >
              {note.title}
            </h2>

            <p className="mt-2.5 text-base leading-relaxed text-cocoa">
              &ldquo;{note.message}&rdquo;
            </p>

            <div className="mt-4 rounded-xl border-2 border-cocoa bg-snow p-3.5 text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-pine">
                Tiny cozy step for today
              </p>
              <p className="mt-1 text-sm font-medium text-cocoa">
                {note.tinyAction}
              </p>
            </div>

            <p className="mt-3 text-xs font-bold text-pine">
              Today’s Christmas bulb is lit! ({summary.currentStreak}-day light streak)
            </p>

            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="diorama-btn mt-4 w-full bg-cranberry px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Carry This With Me
            </button>
          </div>
        </div>
      )}
    </>
  );
}
