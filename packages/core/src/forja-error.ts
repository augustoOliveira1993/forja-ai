import {
  EXIT_CODES,
  type ErrorExitCode,
  type ExitCode,
} from '@forja-ai/contracts';
import {
  redactSensitiveText,
  sanitizeLogData,
  type SanitizedLogObject,
} from './sanitize.js';

export interface ForjaErrorOptions {
  details?: Record<string, unknown>;
  hint?: string;
}

export class ForjaError extends Error {
  readonly code: ErrorExitCode;
  readonly details: SanitizedLogObject;
  readonly hint?: string;

  constructor(
    code: ErrorExitCode,
    message: string,
    options: ForjaErrorOptions = {},
  ) {
    super(redactSensitiveText(message));
    this.name = 'ForjaError';
    this.code = code;
    this.details = sanitizeLogData(options.details ?? {}) as SanitizedLogObject;
    if (options.hint !== undefined)
      this.hint = redactSensitiveText(options.hint);
  }
}

export function exitCodeForError(error: unknown): ExitCode {
  return error instanceof ForjaError ? error.code : EXIT_CODES.unexpected;
}
