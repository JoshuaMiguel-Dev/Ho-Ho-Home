import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { DecorationArt } from '../art/DecorationArt';
import { DECORATIONS } from '../content/decorations';
import { useAppState } from '../context/AppStateContext';
import {
  getChristmasCountdown,
  getDoorStatus,
  getNewYearCountdown,
} from '../utils/dates';
import { SparkleIcon } from './NavIcons';

export function CountdownBanner() {
  const { state, now } = useAppState();
  const countdown = useMemo(() => getChristmasCountdown(now), [now]);
  const newYear = useMemo(() => getNewYearCountdown(now), [now]);

  const readyDoorCount = useMemo(
    () =>
      DECORATIONS.filter(
        (d) => getDoorStatus(d.day, now, state.openedDoors).status === 'unlocked',
      ).length,
    [now, state.openedDoors],
  );

  if (countdown.phase === 'christmas') {
    return (
      <section
        aria-label="Christmas Day greeting"
        className="diorama-card bg-cranberry p-5 text-white"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-cocoa bg-cream">
            <DecorationArt id="star-topper" className="h-14 w-14 animate-pop" />
          </div>
          <div>
            <p className="inline-flex items-center gap-1 rounded-full bg-pine px-2.5 py-0.5 text-xs font-bold text-gold border border-cocoa">
              <SparkleIcon className="h-3.5 w-3.5" />
              <span>December 25</span>
            </p>
            <h2 className="mt-1.5 text-[22px] font-semibold text-white">
              Ho ho ho — Merry Christmas, {state.name}!
            </h2>
            <p className="mt-1 text-sm text-white/95">
              Wishing you a warm, calm, and joyful holiday in your decorated home.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (countdown.phase === 'after-christmas') {
    const newYearText =
      newYear.days === 0 && newYear.hours === 0
        ? newYear.minutes <= 1
          ? 'Almost midnight!'
          : `${newYear.minutes} min to ${newYear.targetYear}`
        : `${newYear.days}d ${newYear.hours}h until ${newYear.targetYear}`;

    return (
      <section
        aria-label="After Christmas and New Year countdown"
        className="diorama-card bg-snow p-5 text-cocoa space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[22px] font-semibold text-pine">
              See you next Christmas!
            </h2>
            <p className="mt-1 text-sm text-cocoa">
              Your cozy rooms and garden stay right here all winter.{' '}
              {readyDoorCount > 0
                ? `You still have ${readyDoorCount} unopened advent ${readyDoorCount === 1 ? 'door' : 'doors'} to catch up on.`
                : 'Thanks for decorating along this season.'}
            </p>
          </div>
          {readyDoorCount > 0 && (
            <Link
              to="/advent"
              className="diorama-btn shrink-0 inline-flex items-center justify-center bg-cranberry px-4 py-2 text-sm font-bold text-white"
            >
              Open {readyDoorCount}
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-cocoa bg-pine px-4 py-2.5 text-cream">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold">
            <SparkleIcon className="h-4 w-4" />
            <span>New Year Countdown</span>
          </span>
          <span className="font-display text-lg font-semibold text-cream">
            {newYearText}
          </span>
        </div>
      </section>
    );
  }

  const timeLabel =
    countdown.days === 0 && countdown.hours === 0
      ? countdown.minutes <= 1
        ? 'Almost midnight!'
        : `${countdown.minutes} minutes to go`
      : null;

  return (
    <section
      aria-label="Countdown to Christmas"
      className="diorama-card bg-pine p-4 sm:p-5 text-cream space-y-3"
    >
      {newYear.isNewYearsDay && (
        <div className="inline-flex items-center gap-1.5 rounded-full bg-cranberry px-3 py-1 text-xs font-bold text-white border border-cocoa">
          <SparkleIcon className="h-3.5 w-3.5 text-gold" />
          <span>Happy New Year {newYear.targetYear}, {state.name}!</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-gold">
            Countdown to Christmas {countdown.year}
          </p>
          {timeLabel ? (
            <p className="mt-1 font-display text-[26px] font-semibold text-cream">
              {timeLabel}
            </p>
          ) : (
            <div className="mt-1.5 flex items-baseline gap-4">
              <div>
                <span className="font-display text-[32px] font-semibold leading-none text-gold">
                  {countdown.days}
                </span>
                <span className="ml-1.5 text-sm font-bold text-cream">
                  {countdown.days === 1 ? 'day' : 'days'}
                </span>
              </div>
              <div>
                <span className="font-display text-[32px] font-semibold leading-none text-gold">
                  {countdown.hours}
                </span>
                <span className="ml-1.5 text-sm font-bold text-cream">
                  {countdown.hours === 1 ? 'hour' : 'hours'}
                </span>
              </div>
            </div>
          )}
        </div>

        {readyDoorCount > 0 && (
          <Link
            to="/advent"
            className="diorama-btn inline-flex items-center gap-1.5 bg-cranberry px-4 py-2 text-sm font-bold text-white"
          >
            <SparkleIcon className="h-4 w-4 text-gold" />
            <span>
              {readyDoorCount === 1
                ? '1 door ready'
                : `${readyDoorCount} doors ready`}
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
