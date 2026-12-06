import { test, expect } from 'vitest';
import { explainAvailability, mockAdapter, type ExplainAdapter, type ExplainInput } from './explain';

const available: ExplainInput = {
  roomLabel: 'Room A-101',
  start: '11:00',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'available',
};

test('E1 F2: available request receives an available explanation', async () => {
  const output = await explainAvailability(available, mockAdapter, 500);
  expect(output.explanation).toContain('available');
  expect(output.explanation).toContain('11:00');
});

test('E2 F2: overlap request says unavailable and mentions overlap', async () => {
  const output = await explainAvailability({
    roomLabel: 'Room A-101', start: '10:30', end: '11:30',
    isAvailable: false, reasonCode: 'overlap',
  }, mockAdapter, 500);
  expect(output.explanation).toContain('unavailable');
  expect(output.explanation.toLowerCase()).toContain('overlap');
});

test('E3 F2: blocked room receives an unavailable explanation', async () => {
  const output = await explainAvailability({
    roomLabel: 'Room B-204', start: '11:00', end: '12:00',
    isAvailable: false, reasonCode: 'room_blocked',
  }, mockAdapter, 500);
  expect(output.explanation).toContain('unavailable');
  expect(output.explanation).toContain('blocked');
});

test('E4 F3: invalid time request is explained from the reason code', async () => {
  const output = await explainAvailability({
    roomLabel: 'Room A-101', start: '12:30', end: '12:00',
    isAvailable: false, reasonCode: 'invalid_time',
  }, mockAdapter, 500);
  expect(output.explanation).toContain('invalid');
});

test('E5 F1: past time request is explained as unavailable', async () => {
  const output = await explainAvailability({
    roomLabel: 'Room A-101', start: '08:00', end: '08:30',
    isAvailable: false, reasonCode: 'past_time',
  }, mockAdapter, 500);
  expect(output.explanation).toContain('unavailable');
});

test('E6 F3: empty room label is rejected before the adapter is called', async () => {
  let called = false;
  const adapter: ExplainAdapter = async () => {
    called = true;
    return { explanation: 'Room is available.' };
  };
  const output = await explainAvailability({ ...available, roomLabel: '   ' }, adapter, 500);
  expect(called).toBe(false);
  expect(output.explanation).toContain('invalid');
});

test('E7 F3: 500-character room label is rejected', async () => {
  let called = false;
  const adapter: ExplainAdapter = async () => {
    called = true;
    return { explanation: 'Room is available.' };
  };
  const output = await explainAvailability({ ...available, roomLabel: 'x'.repeat(500) }, adapter, 500);
  expect(called).toBe(false);
  expect(output.explanation).toContain('invalid');
});

test('E8 F4: an adapter that never answers times out into the fallback', async () => {
  const adapter: ExplainAdapter = () => new Promise(() => undefined);
  const output = await explainAvailability(available, adapter, 20);
  expect(output.explanation).toContain('available');
  expect(output.explanation).toContain('11:00');
});

test('V2 F2: a contradicting or reason-mismatched model answer uses the fallback', async () => {
  const adapter: ExplainAdapter = async () => ({
    explanation: 'Room B-204 is unavailable because it is blocked.',
  });
  const output = await explainAvailability({
    roomLabel: 'Room B-204',
    start: '10:30',
    end: '11:30',
    isAvailable: false,
    reasonCode: 'overlap',
  }, adapter, 500);
  expect(output.explanation).toContain('overlap');
  expect(output.explanation).not.toContain('blocked');
});

test('V2 F2: an unsupported 24:30 time uses the fallback', async () => {
  const adapter: ExplainAdapter = async () => ({
    explanation: 'Room A-101 is unavailable from 23:00 to 24:30 because the request overlaps.',
  });
  const output = await explainAvailability({
    roomLabel: 'Room A-101',
    start: '23:00',
    end: '24:00',
    isAvailable: false,
    reasonCode: 'overlap',
  }, adapter, 500);
  expect(output.explanation).toBe(
    'Room A-101 is unavailable for 23:00-24:00 because it overlaps an existing booking.',
  );
});

test('E9 F4: a simulated API failure produces the fallback', async () => {
  const adapter: ExplainAdapter = async () => {
    throw new Error('Simulated API failure');
  };
  const output = await explainAvailability(available, adapter, 500);
  expect(output.explanation).toContain('available');
});
