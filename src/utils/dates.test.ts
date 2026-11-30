import { describe, expect, it } from 'vitest';
import {
  getChristmasCountdown,
  getDoorStatus,
  getDoorUnlockDate,
  getNewYearCountdown,
  isDoorUnlocked,
} from './dates';

describe('door unlock logic', () => {
  it('locks doors before their December date', () => {
    const nov30 = new Date(2026, 10, 30, 23, 59, 59);
    const dec4Late = new Date(2026, 11, 4, 23, 59, 59);

    expect(isDoorUnlocked(1, nov30)).toBe(false);
    expect(isDoorUnlocked(5, dec4Late)).toBe(false);

    const status = getDoorStatus(5, dec4Late, []);
    expect(status.status).toBe('locked');
    expect(status.isToday).toBe(false);
    expect(status.formattedDate).toBe('Dec 5');
  });

  it('unlocks door N starting at local midnight on Dec N', () => {
    const dec5Midnight = new Date(2026, 11, 5, 0, 0, 0);
    const dec5Afternoon = new Date(2026, 11, 5, 15, 30, 0);

    expect(isDoorUnlocked(5, dec5Midnight)).toBe(true);
    expect(isDoorUnlocked(6, dec5Midnight)).toBe(false);

    const status = getDoorStatus(5, dec5Afternoon, []);
    expect(status.status).toBe('unlocked');
    expect(status.isToday).toBe(true);
  });

  it('keeps past doors unlocked for catch-up through Dec 31', () => {
    const dec10 = new Date(2026, 11, 10, 12, 0);
    const dec25 = new Date(2026, 11, 25, 9, 0);
    const dec31 = new Date(2026, 11, 31, 23, 59);

    expect(isDoorUnlocked(1, dec10)).toBe(true);
    expect(isDoorUnlocked(9, dec10)).toBe(true);
    expect(isDoorUnlocked(11, dec10)).toBe(false);

    expect(isDoorUnlocked(24, dec25)).toBe(true);
    expect(isDoorUnlocked(1, dec31)).toBe(true);
    expect(isDoorUnlocked(24, dec31)).toBe(true);
  });

  it('marks opened doors as opened so they cannot be opened twice', () => {
    const dec5 = new Date(2026, 11, 5, 10, 0);
    const status = getDoorStatus(3, dec5, [1, 3]);
    expect(status.status).toBe('opened');
  });

  it('resets unlock dates when the calendar year rolls over', () => {
    const dec31_2026 = new Date(2026, 11, 31, 23, 59, 59);
    const jan1_2027 = new Date(2027, 0, 1, 0, 0, 0);
    const dec1_2027 = new Date(2027, 11, 1, 0, 0, 0);

    expect(isDoorUnlocked(1, dec31_2026)).toBe(true);
    expect(isDoorUnlocked(1, jan1_2027)).toBe(false);
    expect(getDoorUnlockDate(1, jan1_2027).getFullYear()).toBe(2027);
    expect(isDoorUnlocked(1, dec1_2027)).toBe(true);
  });
});

describe('Christmas countdown logic', () => {
  it('calculates days, hours, and minutes before Dec 25', () => {
    const dec1Midnight = new Date(2026, 11, 1, 0, 0, 0);
    expect(getChristmasCountdown(dec1Midnight)).toEqual({
      phase: 'before-christmas',
      days: 24,
      hours: 0,
      minutes: 0,
      year: 2026,
    });

    const dec24Evening = new Date(2026, 11, 24, 18, 30, 0);
    expect(getChristmasCountdown(dec24Evening)).toEqual({
      phase: 'before-christmas',
      days: 0,
      hours: 5,
      minutes: 30,
      year: 2026,
    });
  });

  it('returns christmas phase all day on Dec 25', () => {
    const morning = new Date(2026, 11, 25, 0, 0, 0);
    const night = new Date(2026, 11, 25, 23, 59, 0);

    expect(getChristmasCountdown(morning).phase).toBe('christmas');
    expect(getChristmasCountdown(night).phase).toBe('christmas');
  });

  it('returns after-christmas phase from Dec 26 to Dec 31', () => {
    const dec26 = new Date(2026, 11, 26, 0, 0, 0);
    const dec31 = new Date(2026, 11, 31, 23, 59, 0);

    expect(getChristmasCountdown(dec26).phase).toBe('after-christmas');
    expect(getChristmasCountdown(dec31).phase).toBe('after-christmas');
  });

  it('starts counting down to next Christmas on Jan 1', () => {
    const jan1_2027 = new Date(2027, 0, 1, 0, 0, 0);
    const countdown = getChristmasCountdown(jan1_2027);

    expect(countdown.phase).toBe('before-christmas');
    expect(countdown.year).toBe(2027);
    expect(countdown.days).toBe(358);
  });
});

describe('New Year countdown logic', () => {
  it('counts down days and hours from Dec 26 to Jan 1 of next year', () => {
    const dec26Noon = new Date(2026, 11, 26, 12, 0, 0);
    expect(getNewYearCountdown(dec26Noon)).toEqual({
      isNewYearsDay: false,
      targetYear: 2027,
      days: 5,
      hours: 12,
      minutes: 0,
    });

    const dec31Late = new Date(2026, 11, 31, 23, 25, 0);
    expect(getNewYearCountdown(dec31Late)).toEqual({
      isNewYearsDay: false,
      targetYear: 2027,
      days: 0,
      hours: 0,
      minutes: 35,
    });
  });

  it('detects New Years Day on January 1', () => {
    const jan1 = new Date(2027, 0, 1, 9, 15, 0);
    expect(getNewYearCountdown(jan1)).toEqual({
      isNewYearsDay: true,
      targetYear: 2027,
      days: 0,
      hours: 0,
      minutes: 0,
    });
  });
});
