import { sanitizeLogData } from '@forja-ai/core';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export type StderrWriter = (line: string) => void;

export interface LoggerOptions {
  writeStderr?: StderrWriter;
  now?: () => Date;
}

export interface Logger {
  debug(message: string, context?: Record<string, unknown>): void;
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, context?: Record<string, unknown>): void;
}

export function createLogger(options: LoggerOptions = {}): Logger {
  const writeStderr =
    options.writeStderr ?? ((line: string) => console.error(line));
  const now = options.now ?? (() => new Date());

  const write = (
    level: LogLevel,
    message: string,
    context?: Record<string, unknown>,
  ): void => {
    const entry: Record<string, unknown> = {
      timestamp: now().toISOString(),
      level,
      message,
    };
    if (context !== undefined) entry.context = context;

    writeStderr(JSON.stringify(sanitizeLogData(entry)));
  };

  return {
    debug: (message, context) => write('debug', message, context),
    info: (message, context) => write('info', message, context),
    warn: (message, context) => write('warn', message, context),
    error: (message, context) => write('error', message, context),
  };
}
