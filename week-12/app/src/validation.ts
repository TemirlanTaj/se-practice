import type { AvailabilityDecision, AvailabilityRequest, Interval } from './booking';

export type BookingFormInput = {
  start: string;
  durationMinutes: string;
  roomBlocked: boolean;
  now: string;
  bookings: readonly Interval[];
};

export type BookingInputValidation =
  | { valid: true; request: AvailabilityRequest }
  | { valid: false; decision: AvailabilityDecision };

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

function parseTime(value: string): number | null {
  const match = TIME_PATTERN.exec(value);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function invalidTime(): BookingInputValidation {
  return {
    valid: false,
    decision: {
      isAvailable: false,
      reasonCode: 'invalid_time',
      message: 'Enter valid HH:MM times and a whole duration greater than 0 that ends by 24:00.',
    },
  };
}

export function validateBookingInput(input: BookingFormInput): BookingInputValidation {
  const start = parseTime(input.start);
  const now = parseTime(input.now);
  if (start === null || now === null || !/^\d+$/.test(input.durationMinutes)) return invalidTime();

  const durationMinutes = Number(input.durationMinutes);
  if (!Number.isSafeInteger(durationMinutes) || durationMinutes <= 0 || start + durationMinutes > 1440) {
    return invalidTime();
  }

  return {
    valid: true,
    request: {
      start,
      durationMinutes,
      now,
      roomBlocked: input.roomBlocked,
      bookings: input.bookings,
    },
  };
}
