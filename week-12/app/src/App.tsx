import { useRef, useState } from 'react';
import { availabilityReason, canBook, type Interval } from './booking';
import { explainAvailability, mockAdapter } from './explain';

type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');
  const [explanation, setExplanation] = useState('');
  const [explanationFallback, setExplanationFallback] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const explanationRun = useRef(0);

  const room = ROOMS.find(r => r.id === roomId)!;

  function invalidateCheck() {
    explanationRun.current += 1;
    setResult(null);
    setError('');
    setExplanation('');
    setExplanationFallback(false);
    setExplaining(false);
  }

  function check() {
    invalidateCheck();
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
      return;
    }

    const ok = canBook({ start: s, end: e, now: n, blocked, bookings: room.bookings });
    setResult(ok);
  }

  async function explain() {
    if (result === null) {
      setError('Check availability before requesting an explanation.');
      return;
    }
    const runId = ++explanationRun.current;
    setExplaining(true);
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    const reasonCode = availabilityReason({ start: s, end: e, now: n, blocked, bookings: room.bookings });
    const adapter = simulateFailure
      ? async () => { throw new Error('Simulated API failure'); }
      : mockAdapter;
    try {
      const output = await explainAvailability({
        roomLabel: room.name,
        start,
        end: endOfDay ? '24:00' : end,
        isAvailable: result,
        reasonCode,
      }, adapter, 750);
      if (runId === explanationRun.current) {
        setExplanation(output.explanation);
        setExplanationFallback(simulateFailure);
      }
    } finally {
      if (runId === explanationRun.current) setExplaining(false);
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => { invalidateCheck(); setRoomId(e.target.value); }}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => { invalidateCheck(); setNow(e.target.value); }} /></label>
        <label>Start<input type="time" value={start} onChange={e => { invalidateCheck(); setStart(e.target.value); }} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => { invalidateCheck(); setEnd(e.target.value); }} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => { invalidateCheck(); setEndOfDay(e.target.checked); }} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => { invalidateCheck(); setBlocked(e.target.checked); }} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      <button
        type="button"
        className="secondary"
        onClick={explain}
        disabled={result === null || explaining}
      >
        {explaining ? 'Generating...' : 'Explain availability'}
      </button>
      <label className="inline simulate">
        <input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} />
        Simulate API failure
      </label>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
      {explanation && (
        <section className="explanation">
          <h2>Generated explanation (mock), not a booking decision</h2>
          <p>{explanation}</p>
          {explanationFallback && <p className="fallback">Safe fallback used after a simulated model failure.</p>}
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
