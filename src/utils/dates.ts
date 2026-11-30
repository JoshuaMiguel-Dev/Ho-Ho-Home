import {
  addDays,
  addHours,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  format,
  isAfter,
  isBefore,
  isSameDay,
  startOfDay,
} from 'date-fns';
import type {
  CountdownInfo,
  DoorDay,
  DoorStatusInfo,
  NewYearCountdownInfo,
} from '../types/app';

const DECEMBER_MONTH_INDEX = 11;
const CHRISTMAS_DAY = 25;

/**
 * Returns local midnight on December `day` of `now`'s local year.
 * Using the multi-argument Date constructor avoids UTC offset shifts.
 */
export function getDoorUnlockDate(day: DoorDay, now: Date): Date {
  return new Date(now.getFullYear(), DECEMBER_MONTH_INDEX, day, 0, 0, 0, 0);
}

/**
 * Door N unlocks on Dec N of the current local year and stays openable
 * through Dec 31 for catch-up. On Jan 1 of the next year it locks again.
 */
export function isDoorUnlocked(day: DoorDay, now: Date): boolean {
  const todayStart = startOfDay(now);
  const unlockDate = getDoorUnlockDate(day, now);
  return !isBefore(todayStart, unlockDate);
}

export function getDoorStatus(
  day: DoorDay,
  now: Date,
  openedDoors: readonly number[],
): DoorStatusInfo {
  const unlockDate = getDoorUnlockDate(day, now);
  const isToday = isSameDay(now, unlockDate);
  const formattedDate = format(unlockDate, 'MMM d');

  if (openedDoors.includes(day)) {
    return {
      day,
      status: 'opened',
      unlockDate,
      isToday,
      formattedDate,
    };
  }

  return {
    day,
    status: isDoorUnlocked(day, now) ? 'unlocked' : 'locked',
    unlockDate,
    isToday,
    formattedDate,
  };
}

/**
 * Computes countdown state relative to Dec 25 of `now`'s local year.
 * - Jan 1 to Dec 24: days, hours, and minutes until Dec 25 00:00 local time.
 * - Dec 25: special Christmas Day state.
 * - Dec 26 to Dec 31: friendly "see you next Christmas" state.
 */
export function getChristmasCountdown(now: Date): CountdownInfo {
  const year = now.getFullYear();
  const christmasStart = new Date(year, DECEMBER_MONTH_INDEX, CHRISTMAS_DAY, 0, 0, 0, 0);
  const todayStart = startOfDay(now);

  if (isSameDay(todayStart, christmasStart)) {
    return { phase: 'christmas', days: 0, hours: 0, minutes: 0, year };
  }

  if (isAfter(todayStart, christmasStart)) {
    return { phase: 'after-christmas', days: 0, hours: 0, minutes: 0, year };
  }

  const days = Math.max(0, differenceInDays(christmasStart, now));
  const afterDays = addDays(now, days);
  const hours = Math.max(0, differenceInHours(christmasStart, afterDays));
  const afterHours = addHours(afterDays, hours);
  const minutes = Math.max(0, differenceInMinutes(christmasStart, afterHours));

  return {
    phase: 'before-christmas',
    days,
    hours,
    minutes,
    year,
  };
}

/**
 * Computes countdown to January 1 of the next local calendar year,
 * and detects New Year's Day (January 1).
 */
export function getNewYearCountdown(now: Date): NewYearCountdownInfo {
  const isNewYearsDay = now.getMonth() === 0 && now.getDate() === 1;
  const targetYear = isNewYearsDay ? now.getFullYear() : now.getFullYear() + 1;

  if (isNewYearsDay) {
    return {
      isNewYearsDay: true,
      targetYear,
      days: 0,
      hours: 0,
      minutes: 0,
    };
  }

  const nextNewYear = new Date(targetYear, 0, 1, 0, 0, 0, 0);
  const days = Math.max(0, differenceInDays(nextNewYear, now));
  const afterDays = addDays(now, days);
  const hours = Math.max(0, differenceInHours(nextNewYear, afterDays));
  const afterHours = addHours(afterDays, hours);
  const minutes = Math.max(0, differenceInMinutes(nextNewYear, afterHours));

  return {
    isNewYearsDay: false,
    targetYear,
    days,
    hours,
    minutes,
  };
}
