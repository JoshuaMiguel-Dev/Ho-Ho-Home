import { useMemo, useState } from 'react';
import { CompanionCatSvg } from '../art/CompanionCatSvg';
import { PlaceableArt } from '../art/FurnitureArt';
import { getDailyNoteForDate } from '../content/dailyNotes';
import { useAppState } from '../context/AppStateContext';
import { getStreakSummary, STREAK_REWARD_TARGET } from '../utils/streak';
import { CloseIcon, SparkleIcon } from './NavIcons';

const BULB_COLORS = [
  '#E8B04B',
  '#B3262E',
  '#DCEBF5',
  '#E8B04B',
  '#1F4D3A',
  '#B3262E',
  '#E8B04B',
] as const;

export function StreakLightsBar() {
  const { state, now, openDailyNote, claimStreakReward } = useAppState();
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [showNotePreview, setShowNotePreview] = useState(false);

  const summary = useMemo(
    () => getStreakSummary(state.streak, now),
    [state.streak, now],
  );
  const todayNote = useMemo(() => getDailyNoteForDate(now), [now]);

  function handleClaimReward() {
    claimStreakReward();
    setShowRewardModal(true);
  }

  return (
    <section
      aria-label="Christmas light streak"
      className="diorama-card bg-cream p-4 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[18px] font-semibold text-pine flex items-center gap-1.5">
            <SparkleIcon className="h-4 w-4 text-cranberry" />
            <span>Christmas Light Streak</span>
          </h2>
          <p className="text-xs text-cocoa/85">
            {summary.rewardUnlocked
              ? 'All 7 bulbs glowing! Your Starlight Reward Bundle is unlocked.'
              : `Light ${STREAK_REWARD_TARGET} bulbs (${summary.bulbsLitCount}/${STREAK_REWARD_TARGET}) to unlock the Starlight Reward Bundle.`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-pine px-3 py-1 text-xs font-bold text-gold border-2 border-cocoa">
            {summary.currentStreak} day{summary.currentStreak === 1 ? '' : 's'} lit
          </span>
        </div>
      </div>

      {/* String of 7 Christmas Bulbs SVG */}
      <div className="rounded-xl border-2 border-cocoa bg-snow/75 px-2 py-2">
        <svg
          viewBox="0 0 360 58"
          fill="none"
          className="h-14 w-full"
          role="img"
          aria-label={`${summary.bulbsLitCount} of ${STREAK_REWARD_TARGET} Christmas bulbs lit`}
        >
          <path
            d="M10 14 Q 90 28 180 14 Q 270 28 350 14"
            stroke="#4A2F27"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          {BULB_COLORS.map((color, index) => {
            const cx = 30 + index * 50;
            const cy = index % 2 === 0 ? 31 : 35;
            const isLit = index < summary.bulbsLitCount;
            return (
              <g key={index}>
                {isLit && (
                  <circle cx={cx} cy={cy + 3} r="15" fill={color} opacity="0.28" />
                )}
                <rect
                  x={cx - 4}
                  y={cy - 13}
                  width="8"
                  height="6"
                  rx="2"
                  fill="#4A2F27"
                />
                <path
                  d={`M${cx - 8} ${cy - 6} C${cx - 10} ${cy + 5} ${cx - 6} ${cy + 15} ${cx} ${cy + 15} C${cx + 6} ${cy + 15} ${cx + 10} ${cy + 5} ${cx + 8} ${cy - 6} Z`}
                  fill={isLit ? color : '#FFF8EC'}
                  stroke="#4A2F27"
                  strokeWidth="2.6"
                />
                {isLit && (
                  <circle cx={cx - 2.5} cy={cy} r="2.2" fill="#FFF8EC" opacity="0.85" />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        {!summary.litToday ? (
          <button
            type="button"
            onClick={() => {
              openDailyNote();
              setShowNotePreview(true);
            }}
            className="diorama-btn bg-cranberry px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            Light Today’s Bulb &amp; Read Note
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowNotePreview((prev) => !prev)}
            className="diorama-btn bg-snow px-4 py-2 text-xs font-bold text-pine cursor-pointer"
          >
            {showNotePreview ? 'Hide Today’s Note' : 'Re-read Today’s Note'}
          </button>
        )}

        {summary.rewardReadyToClaim ? (
          <button
            type="button"
            onClick={handleClaimReward}
            className="diorama-btn animate-nudge bg-gold px-4 py-2 text-xs font-bold text-cocoa cursor-pointer"
          >
            Claim Special Reward!
          </button>
        ) : summary.rewardUnlocked ? (
          <button
            type="button"
            onClick={() => setShowRewardModal(true)}
            className="diorama-btn bg-pine px-4 py-2 text-xs font-bold text-gold cursor-pointer"
          >
            View Starlight Rewards
          </button>
        ) : (
          <span className="text-xs font-bold text-cocoa/80">
            Reward: Starlight Cat Wings + Aurora Sky + Crystal Globe
          </span>
        )}
      </div>

      {showNotePreview && (
        <div className="rounded-xl border-2 border-cocoa bg-snow p-3.5 text-sm text-cocoa">
          <p className="font-display text-base font-semibold text-pine">
            {todayNote.title}
          </p>
          <p className="mt-1">&ldquo;{todayNote.message}&rdquo;</p>
          <p className="mt-1.5 text-xs font-bold text-pine">
            Today’s step: {todayNote.tinyAction}
          </p>
        </div>
      )}

      {showRewardModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/55 px-4 py-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="streak-reward-title"
          onClick={() => setShowRewardModal(false)}
        >
          <div
            className="diorama-card animate-door-reveal relative w-full max-w-md bg-cream p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowRewardModal(false)}
              aria-label="Close reward modal"
              className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa bg-snow text-cocoa cursor-pointer"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-pine px-3.5 py-1 text-xs font-bold text-gold border-2 border-cocoa">
              <SparkleIcon className="h-3.5 w-3.5" />
              <span>7-Bulb Light Streak Reward</span>
            </span>

            <h2
              id="streak-reward-title"
              className="mt-3 text-[24px] font-semibold text-pine"
            >
              Starlight Bundle Unlocked!
            </h2>
            <p className="mt-1 text-sm text-cocoa">
              Ho ho hooray! Your bright holiday habit unlocked three special keepsakes:
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2 text-xs font-bold text-pine">
              <div className="rounded-xl border-2 border-cocoa bg-snow p-2.5 flex flex-col items-center">
                <PlaceableArt id="aurora-crystal-tree" className="h-14 w-14" />
                <span className="mt-1">Aurora Globe</span>
              </div>
              <div className="rounded-xl border-2 border-cocoa bg-snow p-2.5 flex flex-col items-center">
                <CompanionCatSvg
                  cat={{ ...state.cat, outfit: 'starlight-wings' }}
                  className="h-14 w-16"
                />
                <span className="mt-1">Starlight Wings</span>
              </div>
              <div className="rounded-xl border-2 border-cocoa bg-pine p-2.5 flex flex-col items-center justify-center text-gold">
                <SparkleIcon className="h-10 w-10" />
                <span className="mt-2">Aurora Sky</span>
              </div>
            </div>

            <p className="mt-3 text-xs text-cocoa/85">
              Find the Aurora Globe in your Advent Keepsakes tray, Starlight Wings
              in your Cat Wardrobe, and Aurora Sky in Home Style &amp; Cosmetics!
            </p>

            <button
              type="button"
              onClick={() => setShowRewardModal(false)}
              className="diorama-btn mt-4 w-full bg-cranberry px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Awesome, Let’s Decorate!
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
