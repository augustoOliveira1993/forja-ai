import { EXIT_CODES } from '@forja-ai/contracts';
import { describe, expect, it } from 'vitest';
import { exitCodeForError, ForjaError } from '../src/forja-error.js';

describe('ForjaError exit codes', () => {
  it('reserves zero for success', () => {
    expect(EXIT_CODES.success).toBe(0);
  });

  for (const code of [1, 2, 3, 4, 5, 6] as const) {
    it(`preserves documented error code ${code}`, () => {
      expect(exitCodeForError(new ForjaError(code, 'Failure'))).toBe(code);
    });
  }

  it('maps unknown errors to the unexpected failure code', () => {
    expect(exitCodeForError(new Error('unexpected'))).toBe(
      EXIT_CODES.unexpected,
    );
  });
});

it('redacts sensitive data from the error message, details, and hint', () => {
  const error = new ForjaError(
    EXIT_CODES.invalidInput,
    'Invalid token=FORJA_TEST_MESSAGE_123',
    {
      details: {
        apiKey: 'FORJA_TEST_API_KEY_456',
        nested: { authorization: 'Bearer FORJA_TEST_BEARER_789' },
      },
      hint: 'Set token=FORJA_TEST_HINT_012 in the environment',
    },
  );

  const serialized = JSON.stringify({
    message: error.message,
    details: error.details,
    hint: error.hint,
  });
  expect(serialized).not.toMatch(/FORJA_TEST_(?:MESSAGE|API_KEY|BEARER|HINT)_/);
  expect(error.message).toContain('[REDACTED]');
  expect(error.details.apiKey).toBe('[REDACTED]');
  expect(error.hint).toContain('[REDACTED]');
});
