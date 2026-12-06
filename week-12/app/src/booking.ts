export type Interval = {
  start: number;
  end: number;
};

export type AvailabilityReason =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export type AvailabilityRequest = {
  start: number;
  durationMinutes: number;
  now: number;
  roomBlocked: boolean;
  bookings: readonly Interval[];
};

export type AvailabilityDecision = {
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
  message: string;
};

const MINUTES_PER_DAY = 24 * 60;
const MAX_DURATION_MINUTES = 120;

function formatTime(minutes: number): string {
  if (minutes === MINUTES_PER_DAY) return '24:00';
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

function result(reasonCode: AvailabilityReason, message: string): AvailabilityDecision {
  return { isAvailable: reasonCode === 'available', reasonCode, message };
}

export function evaluateAvailability({
  start,
  durationMinutes,
  now,
  roomBlocked,
  bookings,
}: AvailabilityRequest): AvailabilityDecision {
  const end = start + durationMinutes;

  if (
    !Number.isInteger(start)
    || start < 0
    || start >= MINUTES_PER_DAY
    || !Number.isInteger(now)
    || now < 0
    || now >= MINUTES_PER_DAY
    || !Number.isSafeInteger(durationMinutes)
    || durationMinutes <= 0
    || end > MINUTES_PER_DAY
  ) {
    return result('invalid_time', 'Enter valid HH:MM times and a whole duration greater than 0 that ends by 24:00.');
  }
  if (start <= now) {
    return result('past_time', 'Choose a start time later than now.');
  }
  if (durationMinutes > MAX_DURATION_MINUTES) {
    return result('too_long', 'A booking can last at most 120 minutes.');
  }
  if (roomBlocked) {
    return result('room_blocked', 'Room A-101 is blocked.');
  }

  const overlappingBooking = bookings.find(booking => start < booking.end && end > booking.start);
  if (overlappingBooking) {
    return result(
      'overlap',
      `Overlaps the booking ${formatTime(overlappingBooking.start)}-${formatTime(overlappingBooking.end)}.`,
    );
  }

  return result('available', `Room A-101 is available for ${formatTime(start)}-${formatTime(end)}.`);
}
