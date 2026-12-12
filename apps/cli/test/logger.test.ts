import { afterEach, expect, it, vi } from 'vitest';
import { createLogger } from '../src/logger.js';

afterEach(() => vi.restoreAllMocks());

it('writes structured redacted logs to stderr without writing to stdout', () => {
  const stderr = vi.spyOn(console, 'error').mockImplementation(() => undefined);
  const stdout = vi.spyOn(console, 'log').mockImplementation(() => undefined);
  const logger = createLogger({
    now: () => new Date('2026-12-11T13:00:00.000Z'),
  });

  logger.error('Request failed for Bearer FORJA_TEST_BEARER_123', {
    apiKey: 'FORJA_TEST_API_KEY_456',
    authorization: 'Bearer FORJA_TEST_AUTH_789',
    query: 'token=FORJA_TEST_QUERY_012',
  });

  expect(stderr).toHaveBeenCalledOnce();
  expect(stdout).not.toHaveBeenCalled();
  const serialized = String(stderr.mock.calls[0]?.[0]);
  const entry = JSON.parse(serialized) as {
    timestamp: string;
    level: string;
    message: string;
    context: Record<string, unknown>;
  };

  expect(entry.timestamp).toBe('2026-12-11T13:00:00.000Z');
  expect(entry.level).toBe('error');
  expect(entry.context.apiKey).toBe('[REDACTED]');
  expect(serialized).not.toMatch(/FORJA_TEST_(?:BEARER|API_KEY|AUTH|QUERY)_/);
});
