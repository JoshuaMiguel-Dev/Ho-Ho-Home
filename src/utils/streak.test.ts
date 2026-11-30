import { describe, expect, it } from 'vitest';
import { getDailyNoteForDate } from '../content/dailyNotes';
import { addLitDate, getStreakSummary, STREAK_REWARD_TARGET } from './streak';

describe('Christmas light streak logic', () => {
  it('detects waiting daily note and zero streak initially', () => {
    const dec1 = new Date(2026, 11, 1, 10, 0);
    const summary = getStreakSummary(
      { litDates: [], lastOpenedNoteDate: null, rewardClaimed: false },
      dec1,
    );

    expect(summary.litToday).toBe(false);
    expect(summary.noteWaitingToday).toBe(true);
    expect(summary.currentStreak).toBe(0);
    expect(summary.rewardUnlocked).toBe(false);
  });

  it('tracks consecutive days and preserves active chain until today is lit', () => {
    const dec4 = new Date(2026, 11, 4, 9, 0);
    const beforeLightingToday = getStreakSummary(
      {
        litDates: ['2026-12-01', '2026-12-02', '2026-12-03'],
        lastOpenedNoteDate: '2026-12-03',
        rewardClaimed: false,
      },
      dec4,
    );

    expect(beforeLightingToday.litToday).toBe(false);
    expect(beforeLightingToday.noteWaitingToday).toBe(true);
    expect(beforeLightingToday.currentStreak).toBe(3);

    const afterLightingToday = getStreakSummary(
      {
        litDates: addLitDate(
          ['2026-12-01', '2026-12-02', '2026-12-03'],
          '2026-12-04',
        ),
        lastOpenedNoteDate: '2026-12-04',
        rewardClaimed: false,
      },
      dec4,
    );

    expect(afterLightingToday.litToday).toBe(true);
    expect(afterLightingToday.noteWaitingToday).toBe(false);
    expect(afterLightingToday.currentStreak).toBe(4);
  });

  it('resets consecutive streak when a day is missed, while keeping totalLit', () => {
    const dec5 = new Date(2026, 11, 5, 10, 0);
    const summary = getStreakSummary(
      {
        litDates: ['2026-12-01', '2026-12-02', '2026-12-03'],
        lastOpenedNoteDate: '2026-12-03',
        rewardClaimed: false,
      },
      dec5,
    );

    expect(summary.currentStreak).toBe(0);
    expect(summary.totalLit).toBe(3);
  });

  it('unlocks the special reward once 7 bulbs are lit', () => {
    const dec7 = new Date(2026, 11, 7, 11, 0);
    const sevenDays = [
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
      '2026-12-07',
    ];
    const summary = getStreakSummary(
      {
        litDates: sevenDays,
        lastOpenedNoteDate: '2026-12-07',
        rewardClaimed: false,
      },
      dec7,
    );

    expect(summary.currentStreak).toBe(STREAK_REWARD_TARGET);
    expect(summary.rewardUnlocked).toBe(true);
    expect(summary.rewardReadyToClaim).toBe(true);
  });

  it('deduplicates repeated same-day lighting', () => {
    expect(addLitDate(['2026-12-01'], '2026-12-01')).toEqual(['2026-12-01']);
  });
});

describe('daily notes content', () => {
  it('returns dedicated December notes and non-empty notes on any date', () => {
    const dec1 = getDailyNoteForDate(new Date(2026, 11, 1));
    const dec25 = getDailyNoteForDate(new Date(2026, 11, 25));
    const nov30 = getDailyNoteForDate(new Date(2026, 10, 30));

    expect(dec1.title).toMatch(/December/i);
    expect(dec25.title).toMatch(/Merry Christmas/i);
    expect(nov30.message.length).toBeGreaterThan(10);
  });
});
