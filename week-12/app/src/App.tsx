import { useState } from 'react';
import {
  evaluateAvailability,
  type AvailabilityDecision,
  type Interval,
} from './booking';
import { validateBookingInput } from './validation';

const BOOKINGS: readonly Interval[] = [
  { start: 10 * 60, end: 11 * 60 },
  { start: 14 * 60, end: 15 * 60 },
];

function formatTime(minutes: number): string {
  if (minutes === 24 * 60) return '24:00';
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

export default function App() {
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [decision, setDecision] = useState<AvailabilityDecision | null>(null);

  function checkAvailability() {
    const validation = validateBookingInput({
      start,
      durationMinutes,
      roomBlocked,
      now,
      bookings: BOOKINGS,
    });
    setDecision(validation.valid ? evaluateAvailability(validation.request) : validation.decision);
  }

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Fictional campus data</p>
        <h1>Smart Campus Availability</h1>
        <p>Check a time and duration for Room A-101.</p>
      </header>

      <section className="request" aria-label="Availability request">
        <label>
          Current time
          <input
            type="time"
            value={now}
            onChange={event => {
              setNow(event.target.value);
              setDecision(null);
            }}
          />
        </label>
        <label>
          Start
          <input
            type="time"
            value={start}
            onChange={event => {
              setStart(event.target.value);
              setDecision(null);
            }}
          />
        </label>
        <label>
          Duration (minutes)
          <input
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={durationMinutes}
            onChange={event => {
              setDurationMinutes(event.target.value);
              setDecision(null);
            }}
          />
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={roomBlocked}
            onChange={event => {
              setRoomBlocked(event.target.checked);
              setDecision(null);
            }}
          />
          Room blocked
        </label>
      </section>

      <button type="button" onClick={checkAvailability}>Check availability</button>

      {decision && (
        <section
          className={`decision ${decision.isAvailable ? 'decision-available' : 'decision-unavailable'}`}
          role="status"
          aria-label="Availability result"
        >
          <h2>Availability result</h2>
          <p><strong>isAvailable:</strong> <span>{String(decision.isAvailable)}</span></p>
          <p><strong>reasonCode:</strong> <code>{decision.reasonCode}</code></p>
          <p><strong>message:</strong> {decision.message}</p>
        </section>
      )}

      <section className="bookings" aria-label="Existing bookings">
        <h2>Room A-101 bookings</h2>
        <ul>
          {BOOKINGS.map((booking, index) => (
            <li key={index}>
              <strong>B{index + 1}</strong>
              <span>{formatTime(booking.start)}-{formatTime(booking.end)}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
