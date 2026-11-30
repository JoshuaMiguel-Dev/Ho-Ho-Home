import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DecorationArt } from '../art/DecorationArt';
import { DoorRewardModal } from '../components/DoorRewardModal';
import { LockIcon, SparkleIcon } from '../components/NavIcons';
import {
  DECORATIONS,
  getDecorationForDay,
  type DecorationItem,
} from '../content/decorations';
import { useAppState } from '../context/AppStateContext';
import type { DoorDay } from '../types/app';
import { getDoorStatus } from '../utils/dates';

interface ActiveModal {
  item: DecorationItem;
  justOpened: boolean;
}

export function AdventPage() {
  const { state, now, openDoor } = useAppState();
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal | null>(null);

  const doors = useMemo(
    () =>
      DECORATIONS.map((item) => ({
        item,
        info: getDoorStatus(item.day, now, state.openedDoors),
      })),
    [now, state.openedDoors],
  );

  const readyCount = doors.filter((d) => d.info.status === 'unlocked').length;

  function handleDoorClick(day: DoorDay) {
    const info = getDoorStatus(day, now, state.openedDoors);
    const item = getDecorationForDay(day);

    if (info.status === 'locked') {
      setLockedNotice(
        `Ho ho, hold on! Door ${day} opens on ${info.formattedDate}.`,
      );
      return;
    }

    setLockedNotice(null);

    if (info.status === 'opened') {
      setActiveModal({ item, justOpened: false });
      return;
    }

    const openedNow = openDoor(day);
    if (openedNow) {
      setActiveModal({ item, justOpened: true });
    }
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-[28px] font-semibold text-pine">
            Advent Calendar
          </h1>
          <p className="mt-1 text-base text-cocoa">
            {readyCount > 0
              ? `Ho ho! You have ${readyCount} ${readyCount === 1 ? 'door' : 'doors'} ready to open.`
              : state.openedDoors.length === 24
                ? 'All 24 cozy doors are open! Tap any door to revisit its note.'
                : 'One door unlocks each day from December 1 to 24.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/collection"
            className="diorama-btn inline-flex items-center bg-cream px-3.5 py-1.5 text-xs font-bold text-pine"
          >
            Collection ({state.openedDoors.length}/24)
          </Link>
        </div>
      </div>

      {readyCount === 0 && state.openedDoors.length === 0 && (
        <div className="diorama-card bg-snow p-4 text-sm text-cocoa">
          <p className="font-bold text-pine">Counting down to December 1!</p>
          <p className="mt-1">
            All 24 doors are tucked shut for now. Come back starting Dec 1 to
            unwrap one cozy decoration every day—missed days stay open for
            catch-up.
          </p>
        </div>
      )}

      {lockedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="diorama-card bg-snow px-4 py-3 text-sm font-medium text-cocoa flex items-center justify-between gap-3"
        >
          <span>{lockedNotice}</span>
          <button
            type="button"
            onClick={() => setLockedNotice(null)}
            className="text-xs font-bold text-pine underline cursor-pointer min-h-[44px] px-2"
          >
            Got it
          </button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {doors.map(({ item, info }) => {
          const isUnlocked = info.status === 'unlocked';
          const isOpened = info.status === 'opened';

          return (
            <button
              key={item.day}
              type="button"
              onClick={() => handleDoorClick(item.day)}
              aria-label={
                isOpened
                  ? `Day ${item.day}, opened: ${item.name}. Tap to read note.`
                  : isUnlocked
                    ? `Day ${item.day}, ready to open${info.isToday ? ' today' : ' (catch-up)'}.`
                    : `Day ${item.day}, locked until ${info.formattedDate}.`
              }
              className={[
                'relative flex min-h-[108px] flex-col items-center justify-between rounded-2xl border-[2.5px] border-cocoa p-2.5 text-center transition-transform cursor-pointer',
                isUnlocked
                  ? 'bg-cranberry text-white shadow-[0_3px_0_#4A2F27] hover:-translate-y-0.5 active:translate-y-0.5'
                  : isOpened
                    ? 'bg-cream text-cocoa shadow-[0_2px_0_#4A2F27] hover:bg-snow/70'
                    : 'bg-snow text-cocoa shadow-[0_2px_0_#4A2F27] opacity-90',
              ].join(' ')}
            >
              {/* Decorative ribbon cross on unopened doors */}
              {isUnlocked && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 bg-gold/30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 bg-gold/30"
                  />
                </>
              )}

              <div className="relative z-10 flex w-full items-center justify-between">
                <span
                  className={[
                    'font-display text-lg font-semibold leading-none',
                    isUnlocked ? 'text-white' : 'text-pine',
                  ].join(' ')}
                >
                  {item.day}
                </span>
                {isUnlocked && (
                  <SparkleIcon className="h-4 w-4 text-gold" />
                )}
                {!isUnlocked && !isOpened && (
                  <LockIcon className="h-4 w-4 text-cocoa/65" />
                )}
              </div>

              <div className="relative z-10 my-1 flex flex-1 items-center justify-center">
                {isOpened ? (
                  <DecorationArt id={item.id} className="h-12 w-12" />
                ) : isUnlocked ? (
                  <span className="rounded-full bg-pine px-2.5 py-0.5 text-xs font-bold text-gold border border-cocoa">
                    {info.isToday ? 'Today!' : 'Open'}
                  </span>
                ) : (
                  <span className="text-xs font-bold text-cocoa/75">
                    {info.formattedDate}
                  </span>
                )}
              </div>

              <span
                className={[
                  'relative z-10 max-w-full truncate text-[11px] font-bold leading-tight',
                  isUnlocked
                    ? 'text-white'
                    : isOpened
                      ? 'text-pine'
                      : 'text-cocoa/70',
                ].join(' ')}
              >
                {isOpened ? item.name : isUnlocked ? 'Tap to unwrap' : 'Locked'}
              </span>
            </button>
          );
        })}
      </div>

      {activeModal && (
        <DoorRewardModal
          item={activeModal.item}
          justOpened={activeModal.justOpened}
          onClose={() => setActiveModal(null)}
        />
      )}
    </section>
  );
}
