import { format, parseISO } from 'date-fns';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getDailyNoteForDate } from '../content/dailyNotes';
import { DECORATIONS } from '../content/decorations';
import { useAppState } from '../context/AppStateContext';
import { getStreakSummary } from '../utils/streak';
import { CloseIcon, SparkleIcon } from './NavIcons';

export function EnvelopeIcon({ className }: { className?: string }) {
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

interface DailyNoteWidgetProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

type LetterTab = 'today' | 'archive';

/**
 * Floating "Daily Note Waiting" pop-up + full Letterbox modal showing
 * today's daily living note alongside past lit-day & unlocked Advent messages.
 */
export function DailyNoteWidget({
  isOpen,
  onOpen,
  onClose,
}: DailyNoteWidgetProps) {
  const { state, now, openDailyNote } = useAppState();
  const [letterTab, setLetterTab] = useState<LetterTab>('today');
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

  const savedDailyNotes = useMemo(() => {
    const sorted = [...state.streak.litDates].sort().reverse();
    return sorted.map((dateKey) => {
      const parsed = parseISO(dateKey);
      return {
        dateKey,
        label: format(parsed, 'MMM d, yyyy'),
        note: getDailyNoteForDate(parsed),
      };
    });
  }, [state.streak.litDates]);

  const unlockedAdventNotes = useMemo(() => {
    const openedSet = new Set(state.openedDoors);
    return DECORATIONS.filter((d) => openedSet.has(d.day)).sort(
      (a, b) => b.day - a.day,
    );
  }, [state.openedDoors]);

  useEffect(() => {
    if (!isOpen) return;
    openDailyNote();
    closeBtnRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, openDailyNote]);

  function handleOpenNote() {
    setLetterTab('today');
    openDailyNote();
    onOpen();
  }

  const showWaitingPopup =
    summary.noteWaitingToday &&
    !isOpen &&
    dismissedBannerForKey !== summary.todayKey;

  const archiveCount = savedDailyNotes.length + unlockedAdventNotes.length;

  return (
    <>
      {showWaitingPopup && (
        <div
          role="region"
          aria-label="Daily note notification"
          className="fixed right-2.5 bottom-[64px] left-2.5 z-40 mx-auto max-w-md pointer-events-none lg:right-6 lg:left-auto lg:bottom-[74px] lg:mx-0"
        >
          <div className="pointer-events-auto diorama-card animate-nudge bg-cranberry px-2.5 py-1.5 text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="relative shrink-0">
                <EnvelopeIcon className="h-7 w-7" />
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-gold border border-cocoa"
                />
              </div>
              <p className="font-display text-xs sm:text-sm font-semibold leading-tight text-white truncate">
                Daily Letter waiting!
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleOpenNote}
                className="min-h-[34px] rounded-full border-2 border-cocoa bg-gold px-3 py-0.5 text-xs font-bold text-cocoa shadow-[0_2px_0_#4A2F27] cursor-pointer"
              >
                Open
              </button>
              <button
                type="button"
                onClick={() => setDismissedBannerForKey(summary.todayKey)}
                aria-label="Remind me later"
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa cursor-pointer"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/55 px-3 py-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="daily-note-title"
          onClick={onClose}
        >
          <div
            className="diorama-card animate-door-reveal flex max-h-[88dvh] w-full max-w-md flex-col overflow-hidden bg-cream"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pinned Letterbox Header */}
            <div className="shrink-0 flex items-center justify-between gap-2 border-b-2 border-cocoa bg-pine px-4 py-2.5 text-cream">
              <div className="flex items-center gap-2 min-w-0">
                <EnvelopeIcon className="h-7 w-7 shrink-0" />
                <h2
                  id="daily-note-title"
                  className="font-display text-lg font-semibold text-cream truncate"
                >
                  Holiday Letters
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close letters"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Pinned Sub-tabs: Today vs Saved Letters */}
            <div
              role="tablist"
              aria-label="Letter categories"
              className="shrink-0 grid grid-cols-2 gap-1.5 border-b-2 border-cocoa/20 bg-snow/75 px-3 py-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={letterTab === 'today'}
                onClick={() => setLetterTab('today')}
                className={[
                  'min-h-[36px] rounded-full border-2 border-cocoa px-3 py-1 text-xs font-bold cursor-pointer',
                  letterTab === 'today'
                    ? 'bg-cranberry text-white shadow-[0_1.5px_0_#4A2F27]'
                    : 'bg-cream text-cocoa',
                ].join(' ')}
              >
                Today’s Note
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={letterTab === 'archive'}
                onClick={() => setLetterTab('archive')}
                className={[
                  'min-h-[36px] rounded-full border-2 border-cocoa px-3 py-1 text-xs font-bold cursor-pointer',
                  letterTab === 'archive'
                    ? 'bg-pine text-cream shadow-[0_1.5px_0_#4A2F27]'
                    : 'bg-cream text-cocoa',
                ].join(' ')}
              >
                Saved Letters ({archiveCount})
              </button>
            </div>

            {/* Scrollable Letter Content */}
            <div className="studio-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain p-4">
              {letterTab === 'today' ? (
                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-pine px-3.5 py-1 text-xs font-bold text-gold border-2 border-cocoa">
                    <SparkleIcon className="h-3.5 w-3.5" />
                    <span>{formattedToday}</span>
                  </div>

                  <div className="mx-auto mt-3 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-cocoa bg-snow">
                    <EnvelopeIcon className="h-10 w-10" />
                  </div>

                  <h3 className="mt-3 font-display text-[22px] font-semibold text-pine">
                    {note.title}
                  </h3>

                  <p className="mt-2 text-base leading-relaxed text-cocoa">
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
                    onClick={onClose}
                    className="diorama-btn mt-4 w-full bg-cranberry px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
                  >
                    Carry This With Me
                  </button>
                </div>
              ) : archiveCount === 0 ? (
                <p className="rounded-xl border-2 border-dashed border-cocoa/35 bg-snow/60 p-4 text-center text-sm text-cocoa">
                  Your daily living notes and unwrapped Advent messages will be
                  saved right here to re-read anytime.
                </p>
              ) : (
                <div className="space-y-3">
                  {savedDailyNotes.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-pine">
                        Daily Living Letters ({savedDailyNotes.length})
                      </p>
                      {savedDailyNotes.map((entry) => (
                        <article
                          key={entry.dateKey}
                          className="rounded-xl border-2 border-cocoa bg-snow p-3 text-left"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-sm font-semibold text-pine">
                              {entry.note.title}
                            </h3>
                            <span className="text-[10px] font-bold text-cocoa/75 shrink-0">
                              {entry.label}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-cocoa">
                            &ldquo;{entry.note.message}&rdquo;
                          </p>
                          <p className="mt-1 text-[11px] font-bold text-pine">
                            Step: {entry.note.tinyAction}
                          </p>
                        </article>
                      ))}
                    </div>
                  )}

                  {unlockedAdventNotes.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-pine">
                        Advent Door Notes ({unlockedAdventNotes.length})
                      </p>
                      {unlockedAdventNotes.map((item) => (
                        <article
                          key={item.id}
                          className="rounded-xl border-2 border-cocoa bg-cream p-3 text-left"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-sm font-semibold text-cranberry">
                              Day {item.day} · {item.name}
                            </h3>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-cocoa">
                            &ldquo;{item.adventMessage}&rdquo;
                          </p>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
