import { describe, expect, test } from 'vitest';
import { evaluateAvailability, type Interval } from './booking';
import { validateBookingInput } from './validation';

const bookings: Interval[] = [
  { start: 10 * 60, end: 11 * 60 },
  { start: 14 * 60, end: 15 * 60 },
];

function check(start: string, durationMinutes: string, roomBlocked = false) {
  const validation = validateBookingInput({
    start,
    durationMinutes,
    roomBlocked,
    now: '09:00',
    bookings,
  });
  return validation.valid ? evaluateAvailability(validation.request) : validation.decision;
}

describe('Week 12 contract cases', () => {
  test('T1: an available future interval returns available', () => {
    expect(check('11:30', '60').reasonCode).toBe('available');
  });

  test('T2: an interval overlapping B1 returns overlap', () => {
    expect(check('10:30', '60').reasonCode).toBe('overlap');
  });

  test('T3: a blocked room returns room_blocked', () => {
    expect(check('11:30', '60', true).reasonCode).toBe('room_blocked');
  });

  test('T4: a zero duration returns invalid_time', () => {
    expect(check('11:30', '0').reasonCode).toBe('invalid_time');
  });

  test('T5: a duration over 120 minutes returns too_long', () => {
    expect(check('11:30', '121').reasonCode).toBe('too_long');
  });

  test('T6: a start time before now returns past_time', () => {
    expect(check('08:00', '30').reasonCode).toBe('past_time');
  });

  test('T7: a request ending exactly when B2 starts is available', () => {
    expect(check('13:00', '60').reasonCode).toBe('available');
  });

  test('T8: running T1-T7 leaves both bookings unchanged', () => {
    const before = bookings.map(booking => ({ ...booking }));
    const cases: Array<[string, string, boolean]> = [
      ['11:30', '60', false],
      ['10:30', '60', false],
      ['11:30', '60', true],
      ['11:30', '0', false],
      ['11:30', '121', false],
      ['08:00', '30', false],
      ['13:00', '60', false],
    ];
    cases.forEach(([start, duration, blocked]) => check(start, duration, blocked));
    expect(bookings).toEqual(before);
  });
});

test('rule precedence is past-time, too-long, then blocked', () => {
  expect(check('08:00', '121', true).reasonCode).toBe('past_time');
  expect(check('10:30', '121', true).reasonCode).toBe('too_long');
  expect(check('10:30', '60', true).reasonCode).toBe('room_blocked');
});

test('overlap uses strict boundaries so touching an existing booking is allowed', () => {
  expect(check('09:00', '60').reasonCode).toBe('past_time');
  expect(check('11:00', '60').reasonCode).toBe('available');
});
