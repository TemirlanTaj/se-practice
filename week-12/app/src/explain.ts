import type { AvailabilityReason } from './booking';

export type ExplainInput = {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
};

export type ExplanationOutput = { explanation: string };

export type ExplainAdapter = (
  input: ExplainInput,
) => Promise<ExplanationOutput>;

export const SYSTEM_INSTRUCTION =
  'You explain campus-room availability. Use only roomLabel, start, end, isAvailable, and reasonCode only. ' +
  'Never override isAvailable, add a booking or person, or claim a time not supplied. Write at most ' +
  'two sentences and agree with the status. If facts are unavailable, say only that.';

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

function validTime(value: string): boolean {
  return TIME_PATTERN.test(value) || value === '24:00';
}

export function validateExplainInput(input: ExplainInput): boolean {
  if (!input || typeof input.roomLabel !== 'string') return false;
  const roomLabel = input.roomLabel.trim();
  if (roomLabel.length < 1 || roomLabel.length > 60) return false;
  if (typeof input.start !== 'string' || !validTime(input.start) || input.start === '24:00') return false;
  if (typeof input.end !== 'string' || !validTime(input.end)) return false;
  if (typeof input.isAvailable !== 'boolean') return false;
  if (![
    'invalid_time', 'past_time', 'too_long',
    'room_blocked', 'overlap', 'available',
  ].includes(input.reasonCode)) return false;
  const expectedAvailable = input.reasonCode === 'available';
  return input.isAvailable === expectedAvailable;
}

export function fallback(input: ExplainInput): ExplanationOutput {
  const room = input.roomLabel.trim();
  let text: string;
  switch (input.reasonCode) {
    case 'invalid_time':
      text = `${room} cannot be booked because the start or end time is invalid.`;
      break;
    case 'past_time':
      text = `${room} is unavailable because the request starts before or at the current time.`;
      break;
    case 'too_long':
      text = `${room} is unavailable because the request is longer than 120 minutes.`;
      break;
    case 'room_blocked':
      text = `${room} is unavailable because the room is blocked.`;
      break;
    case 'overlap':
      text = `${room} is unavailable for ${input.start}-${input.end} because it overlaps an existing booking.`;
      break;
    default:
      text = `${room} is available for ${input.start}-${input.end}.`;
  }
  return { explanation: text };
}

function sentenceCount(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/[.!?]+(?:\s|$)/).filter(part => part.trim()).length;
}

function validateExplanation(input: ExplainInput, output: ExplanationOutput): boolean {
  if (!output || typeof output.explanation !== 'string') return false;
  const text = output.explanation.trim();
  if (!text || text.length > 280) return false;
  if (sentenceCount(text) > 2) return false;

  const outputSaysAvailable = /\bavailable\b/i.test(text);
  const outputSaysUnavailable = /\bunavailable\b/i.test(text);
  if (input.isAvailable && (!outputSaysAvailable || outputSaysUnavailable)) return false;
  if (!input.isAvailable && (!outputSaysUnavailable || outputSaysAvailable)) return false;

  const reasonMatches: Record<AvailabilityReason, boolean> = {
    invalid_time: /\binvalid\b/i.test(text),
    past_time: /\b(current time|past|before)\b/i.test(text),
    too_long: /\b120\b/i.test(text),
    room_blocked: /\blocked\b/i.test(text),
    overlap: /\boverlap\b/i.test(text),
    available: /\bavailable\b/i.test(text),
  };
  if (!reasonMatches[input.reasonCode]) return false;

  const mentionedTimes = text.match(/\b\d{2}:\d{2}\b/g) ?? [];
  const allowedTimes = new Set([input.start, input.end]);
  if (mentionedTimes.some(time => !allowedTimes.has(time))) return false;
  return true;
}

export async function explainAvailability(
  input: ExplainInput,
  adapter: ExplainAdapter,
  timeoutMs: number,
): Promise<ExplanationOutput> {
  if (!validateExplainInput(input)) {
    return { explanation: 'The request could not be explained because the input is invalid.' };
  }
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    return fallback(input);
  }

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeout = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error('Explanation timeout')), timeoutMs);
    });
    const output = await Promise.race([adapter(input), timeout]);
    if (!validateExplanation(input, output)) return fallback(input);
    return output;
  } catch {
    return fallback(input);
  } finally {
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  }
}

export const mockAdapter: ExplainAdapter = async (input) => fallback(input);
