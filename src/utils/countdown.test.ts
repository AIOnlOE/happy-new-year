import { describe, expect, it } from 'vitest';
import {
  NEW_YEAR_2027_VN_MS,
  calculateCountdown,
  formatVietnamTarget,
  padTwoDigits,
} from './countdown';

describe('countdown utilities (Asia/Ho_Chi_Minh)', () => {
  it('resolves 2027-01-01 00:00:00+07:00 to exact UTC instant 2026-12-31T17:00:00Z', () => {
    expect(NEW_YEAR_2027_VN_MS).toBe(Date.UTC(2026, 11, 31, 17, 0, 0));
    expect(formatVietnamTarget(NEW_YEAR_2027_VN_MS)).toContain('2027');
  });

  it('calculates days, hours, minutes, seconds accurately before midnight', () => {
    const twoDaysThreeHoursFiveSecBefore =
      NEW_YEAR_2027_VN_MS - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000;

    const result = calculateCountdown(twoDaysThreeHoursFiveSecBefore);
    expect(result.isReached).toBe(false);
    expect(result.days).toBe(2);
    expect(result.hours).toBe(3);
    expect(result.minutes).toBe(4);
    expect(result.seconds).toBe(5);
  });

  it('reaches zero exactly at 2027-01-01 00:00:00+07:00 without negatives', () => {
    const exactMidnight = calculateCountdown(NEW_YEAR_2027_VN_MS);
    expect(exactMidnight).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
      isReached: true,
    });
  });

  it('never produces negative numbers after midnight', () => {
    const fiveHoursAfter = NEW_YEAR_2027_VN_MS + 5 * 3600 * 1000;
    const result = calculateCountdown(fiveHoursAfter);
    expect(result.isReached).toBe(true);
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
    expect(result.totalRemainingMs).toBe(0);
  });

  it('pads single digits cleanly', () => {
    expect(padTwoDigits(0)).toBe('00');
    expect(padTwoDigits(7)).toBe('07');
    expect(padTwoDigits(23)).toBe('23');
    expect(padTwoDigits(-3)).toBe('00');
  });
});
