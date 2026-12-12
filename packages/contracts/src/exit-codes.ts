export const EXIT_CODES = {
  success: 0,
  unexpected: 1,
  invalidInput: 2,
  gateFailed: 3,
  conflict: 4,
  unauthorized: 5,
  incompatibleVersion: 6,
} as const;

export type ExitCode = (typeof EXIT_CODES)[keyof typeof EXIT_CODES];
export type ErrorExitCode = Exclude<ExitCode, typeof EXIT_CODES.success>;
