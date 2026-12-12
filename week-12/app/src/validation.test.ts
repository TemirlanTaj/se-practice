import { expect, test } from 'vitest';
import { validateBookingInput } from './validation';

const fixedFields = {
  roomBlocked: false,
  now: '09:00',
  bookings: [],
};

test.each(['1.5', '-5', 'abc', ''])('rejects a non-positive or non-whole duration: %s', durationMinutes => {
  const result = validateBookingInput({
    ...fixedFields,
    start: '11:30',
    durationMinutes,
  });
  expect(result.valid).toBe(false);
  if (!result.valid) expect(result.decision.reasonCode).toBe('invalid_time');
});

test('rejects malformed times and a duration that extends beyond 24:00', () => {
  const malformedTime = validateBookingInput({
    ...fixedFields,
    start: '9:30',
    durationMinutes: '30',
  });
  const afterMidnight = validateBookingInput({
    ...fixedFields,
    start: '23:30',
    durationMinutes: '31',
  });

  expect(malformedTime.valid).toBe(false);
  expect(afterMidnight.valid).toBe(false);
  if (!malformedTime.valid) expect(malformedTime.decision.reasonCode).toBe('invalid_time');
  if (!afterMidnight.valid) expect(afterMidnight.decision.reasonCode).toBe('invalid_time');
});
