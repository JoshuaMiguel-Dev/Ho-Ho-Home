import { format, subDays } from 'date-fns';
import type { StreakState } from '../types/app';

export const STREAK_REWARD_TARGET = 7 as const;

export function toLocalDateKey(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export interface StreakSummary {
  todayKey: string;
  litToday: boolean;
  noteWaitingToday: boolean;
  currentStreak: number;
  totalLit: number;
  bulbsLitCount: number;
  rewardUnlocked: boolean;
  rewardReadyToClaim: boolean;
}

/**
 * Computes the consecutive daily Christmas Light streak using local YYYY-MM-DD keys.
 * If today is not yet lit, preserves yesterday's active streak so users see
 * their ongoing chain before lighting today's bulb.
 */
export function getStreakSummary(
  streak: StreakState,
  now: Date,
): StreakSummary {
  const todayKey = toLocalDateKey(now);
  const litSet = new Set(streak.litDates);
  const litToday = litSet.has(todayKey);

  let currentStreak = 0;
  let cursor = litToday ? now : subDays(now, 1);

  while (litSet.has(toLocalDateKey(cursor))) {
    currentStreak += 1;
    cursor = subDays(cursor, 1);
    if (currentStreak >= 366) break;
  }

  const totalLit = litSet.size;
  const rewardUnlocked =
    streak.rewardClaimed ||
    currentStreak >= STREAK_REWARD_TARGET ||
    totalLit >= STREAK_REWARD_TARGET;
  const rewardReadyToClaim = rewardUnlocked && !streak.rewardClaimed;

  return {
    todayKey,
    litToday,
    noteWaitingToday: streak.lastOpenedNoteDate !== todayKey,
    currentStreak,
    totalLit,
    bulbsLitCount: Math.min(STREAK_REWARD_TARGET, Math.max(currentStreak, totalLit)),
    rewardUnlocked,
    rewardReadyToClaim,
  };
}

export function addLitDate(
  litDates: readonly string[],
  dateKey: string,
): string[] {
  if (litDates.includes(dateKey)) return [...litDates];
  return [...litDates, dateKey].sort();
}
