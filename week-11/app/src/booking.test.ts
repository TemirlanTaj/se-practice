import { test, expect } from 'vitest';
import { canBook } from './booking';

const fixture = () => ({
  now: 540,
  blocked: false,
  bookings: [{ start: 600, end: 660 }],
});

test('T01 AC4: request touching the booking after it (660-720) is allowed', () => {
  expect(canBook({ ...fixture(), start: 660, end: 720 })).toBe(true);
});

test('T02 AC1: request starting exactly now (540-570) is rejected', () => {
  expect(canBook({ ...fixture(), start: 540, end: 570 })).toBe(false);
});

test('T03 AC1: zero duration (720-720) is rejected', () => {
  expect(canBook({ ...fixture(), start: 720, end: 720 })).toBe(false);
});

test('T04 AC1: reversed interval (750-720) is rejected', () => {
  expect(canBook({ ...fixture(), start: 750, end: 720 })).toBe(false);
});

test('T05 AC1: request past the end of the day (1380-1441) is rejected', () => {
  expect(canBook({ ...fixture(), start: 1380, end: 1441 })).toBe(false);
});

test('T06 AC2: exactly 120 minutes (720-840) is allowed', () => {
  expect(canBook({ ...fixture(), start: 720, end: 840 })).toBe(true);
});

test('T07 AC2: 121 minutes (720-841) is rejected', () => {
  expect(canBook({ ...fixture(), start: 720, end: 841 })).toBe(false);
});

test('T08 AC4: request touching the booking before it (570-600) is allowed', () => {
  expect(canBook({ ...fixture(), start: 570, end: 600 })).toBe(true);
});

test('T09 AC4: partial overlap (630-690) is rejected', () => {
  expect(canBook({ ...fixture(), start: 630, end: 690 })).toBe(false);
});

test('T10 AC4: request containing the booking (570-690) is rejected', () => {
  expect(canBook({ ...fixture(), start: 570, end: 690 })).toBe(false);
});

test('T11 AC4: request inside the booking (615-645) is rejected', () => {
  expect(canBook({ ...fixture(), start: 615, end: 645 })).toBe(false);
});

test('T12 AC4: identical to the booking (600-660) is rejected', () => {
  expect(canBook({ ...fixture(), start: 600, end: 660 })).toBe(false);
});

test('T13 AC3: blocked room rejects an otherwise valid request (660-720)', () => {
  expect(canBook({ ...fixture(), start: 660, end: 720, blocked: true })).toBe(false);
});

test('T14 AC4: the same request as T09 with no bookings (630-690) is allowed', () => {
  expect(canBook({ ...fixture(), start: 630, end: 690, bookings: [] })).toBe(true);
});

test('T15 AC5: an Available request leaves the bookings unchanged', () => {
  const bookings = [{ start: 600, end: 660 }];
  const copy = bookings.map(b => ({ ...b }));
  const result = canBook({ now: 540, blocked: false, bookings, start: 720, end: 780 });
  expect(result).toBe(true);
  expect(bookings).toEqual(copy);
});

test('X1 AC1: a request that ends exactly at 24:00 (1380-1440) is allowed', () => {
  expect(canBook({ ...fixture(), start: 1380, end: 1440 })).toBe(true);
});

test('X2 AC4: a gap between two bookings (660-720) touching both is allowed', () => {
  const bookings = [{ start: 600, end: 660 }, { start: 720, end: 780 }];
  expect(canBook({ now: 540, blocked: false, bookings, start: 660, end: 720 })).toBe(true);
});

test('V1 F2: an invalid interval is rejected before it can become a decision', () => {
  expect(canBook({ now: 540, blocked: false, bookings: [], start: 750, end: 720 })).toBe(false);
});
