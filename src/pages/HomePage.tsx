import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CountdownBanner } from '../components/CountdownBanner';
import { CozyRoomBoard } from '../components/CozyRoomBoard';
import { CloseIcon, SparkleIcon } from '../components/NavIcons';
import { StreakLightsBar } from '../components/StreakLightsBar';
import { DECORATIONS } from '../content/decorations';
import { useAppState } from '../context/AppStateContext';
import {
  getChristmasCountdown,
  getDoorStatus,
  getNewYearCountdown,
} from '../utils/dates';
import { getStreakSummary, STREAK_REWARD_TARGET } from '../utils/streak';

const MINI_BULB_COLORS = [
  '#E8B04B',
  '#B3262E',
  '#DCEBF5',
  '#E8B04B',
  '#4EA87E',
  '#B3262E',
  '#E8B04B',
] as const;

export function HomePage() {
  const { state, now } = useAppState();
  const [showStatusModal, setShowStatusModal] = useState(false);

  const countdown = useMemo(() => getChristmasCountdown(now), [now]);
  const newYear = useMemo(() => getNewYearCountdown(now), [now]);
  const streakSummary = useMemo(
    () => getStreakSummary(state.streak, now),
    [state.streak, now],
  );
  const readyDoorCount = useMemo(
    () =>
      DECORATIONS.filter(
        (d) => getDoorStatus(d.day, now, state.openedDoors).status === 'unlocked',
      ).length,
    [now, state.openedDoors],
  );

  const compactCountdownText = useMemo(() => {
    if (countdown.phase === 'christmas') {
      return 'Merry Christmas!';
    }
    if (countdown.phase === 'after-christmas') {
      return `${newYear.days}d ${newYear.hours}h to ${newYear.targetYear}`;
    }
    if (countdown.days === 0 && countdown.hours === 0) {
      return countdown.minutes <= 1
        ? 'Almost Dec 25!'
        : `${countdown.minutes}m to Dec 25`;
    }
    return `${countdown.days}d ${countdown.hours}h to Dec 25`;
  }, [countdown, newYear]);

  const needsStreakAttention =
    !streakSummary.litToday || streakSummary.rewardReadyToClaim;

  useEffect(() => {
    if (!showStatusModal) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setShowStatusModal(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showStatusModal]);

  return (
    <section className="flex h-full min-h-0 flex-col gap-1.5 lg:gap-3 overflow-hidden">
      {/* Compact Pinned Status Strip (spacious on PC, tight on mobile) */}
      <div className="shrink-0 flex items-center justify-between gap-2 rounded-2xl border-[2.5px] border-cocoa bg-pine px-2.5 sm:px-4 py-1.5 lg:py-2.5 text-cream shadow-[0_2px_0_#4A2F27]">
        <button
          type="button"
          onClick={() => setShowStatusModal(true)}
          className="flex min-w-0 flex-1 items-center gap-2 lg:gap-4 text-left cursor-pointer"
          aria-label={`Welcome home ${state.name}. ${compactCountdownText}. Tap to view countdown and Christmas lights.`}
        >
          <div className="min-w-0 flex flex-col lg:flex-row lg:items-baseline lg:gap-3">
            <h1 className="truncate font-display text-[15px] sm:text-[18px] lg:text-[22px] font-semibold leading-tight text-cream">
              Welcome home, {state.name}!
            </h1>
            <p className="flex items-center gap-1.5 text-[11px] sm:text-xs lg:text-sm font-bold text-gold truncate">
              <SparkleIcon className="h-3 w-3 lg:h-4 lg:w-4 shrink-0" />
              <span className="truncate">{compactCountdownText}</span>
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1.5 lg:gap-2.5 shrink-0">
          {readyDoorCount > 0 && (
            <Link
              to="/advent"
              className="rounded-full border-2 border-cocoa bg-cranberry px-2.5 py-1 text-[11px] lg:text-xs font-bold text-white shadow-[0_1.5px_0_#4A2F27]"
            >
              {readyDoorCount} {readyDoorCount === 1 ? 'door' : 'doors'} ready
            </Link>
          )}

          <button
            type="button"
            onClick={() => setShowStatusModal(true)}
            aria-label={`Christmas light streak: ${streakSummary.bulbsLitCount} of ${STREAK_REWARD_TARGET} bulbs lit. Tap to open details.`}
            className="relative flex items-center gap-1.5 lg:gap-2 rounded-full border-2 border-cocoa bg-cream px-2 lg:px-3 py-1 lg:py-1.5 text-cocoa shadow-[0_1.5px_0_#4A2F27] cursor-pointer"
          >
            {needsStreakAttention && (
              <span
                aria-hidden="true"
                className={[
                  'absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border border-cocoa',
                  streakSummary.rewardReadyToClaim ? 'bg-gold' : 'bg-cranberry',
                ].join(' ')}
              />
            )}
            <svg
              viewBox="0 0 88 18"
              fill="none"
              className="h-4 w-[72px] sm:w-[86px] lg:h-5 lg:w-[104px]"
              aria-hidden="true"
            >
              <path
                d="M4 4 Q 24 8 44 4 Q 64 8 84 4"
                stroke="#4A2F27"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {MINI_BULB_COLORS.map((color, idx) => {
                const cx = 8 + idx * 12;
                const cy = idx % 2 === 0 ? 10.5 : 12;
                const lit = idx < streakSummary.bulbsLitCount;
                return (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="4"
                    fill={lit ? color : '#FFF8EC'}
                    stroke="#4A2F27"
                    strokeWidth="1.5"
                  />
                );
              })}
            </svg>
            <span className="text-[11px] lg:text-xs font-bold text-pine leading-none">
              {streakSummary.bulbsLitCount}/{STREAK_REWARD_TARGET}
              <span className="hidden lg:inline"> lights</span>
            </span>
          </button>
        </div>
      </div>

      {/* Pinned Cozy Room + Scrollable Unified Studio Dock */}
      <CozyRoomBoard />

      {/* Full Countdown & 7-Bulb Christmas Light Streak Modal */}
      {showStatusModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/55 px-3 py-4"
          role="dialog"
          aria-modal="true"
          aria-label="Countdown and Christmas Light Streak"
          onClick={() => setShowStatusModal(false)}
        >
          <div
            className="diorama-card flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden bg-cream"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 flex items-center justify-between border-b-2 border-cocoa bg-pine px-4 py-2.5 text-cream">
              <h2 className="font-display text-lg font-semibold text-cream">
                Holiday Countdown &amp; Lights
              </h2>
              <button
                type="button"
                onClick={() => setShowStatusModal(false)}
                aria-label="Close countdown and lights"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cocoa bg-cream text-cocoa cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="studio-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain p-3.5 space-y-3.5">
              <CountdownBanner />
              <StreakLightsBar />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
