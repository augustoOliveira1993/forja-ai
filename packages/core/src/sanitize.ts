export type SanitizedLogValue =
  | string
  | number
  | boolean
  | null
  | SanitizedLogValue[]
  | { [key: string]: SanitizedLogValue };

export type SanitizedLogObject = { [key: string]: SanitizedLogValue };

const redactedValue = '[REDACTED]';
const sensitiveKeyPattern =
  /(?:api[-_]?key|access[-_]?token|authorization|client[-_]?secret|password|refresh[-_]?token|secret|token)/i;
const sensitiveAssignmentPattern =
  /\b((?:api[-_]?key|access[-_]?token|authorization|client[-_]?secret|password|refresh[-_]?token|secret|token)\b\s*[:=]\s*)(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi;
const bearerTokenPattern = /\b(Bearer\s+)[A-Za-z0-9._~+/=-]+/gi;

export function redactSensitiveText(value: string): string {
  return value
    .replace(bearerTokenPattern, `$1${redactedValue}`)
    .replace(sensitiveAssignmentPattern, `$1${redactedValue}`);
}

export function sanitizeLogData(value: unknown): SanitizedLogValue {
  return sanitizeValue(value, '', new WeakSet<object>());
}

function sanitizeValue(
  value: unknown,
  key: string,
  ancestors: WeakSet<object>,
): SanitizedLogValue {
  if (sensitiveKeyPattern.test(key)) return redactedValue;
  if (value === null || typeof value === 'boolean' || typeof value === 'number')
    return value;
  if (typeof value === 'string') return redactSensitiveText(value);
  if (typeof value === 'bigint') return value.toString();
  if (
    typeof value === 'undefined' ||
    typeof value === 'function' ||
    typeof value === 'symbol'
  ) {
    return '[UNSUPPORTED]';
  }

  if (value instanceof Error) {
    return {
      name: redactSensitiveText(value.name),
      message: redactSensitiveText(value.message),
    };
  }

  if (value instanceof Date)
    return Number.isNaN(value.valueOf())
      ? '[INVALID_DATE]'
      : value.toISOString();
  if (ancestors.has(value)) return '[CIRCULAR]';

  ancestors.add(value);
  try {
    if (Array.isArray(value))
      return value.map((item) => sanitizeValue(item, '', ancestors));

    return Object.fromEntries(
      Object.entries(value).map(([childKey, childValue]) => [
        childKey,
        sanitizeValue(childValue, childKey, ancestors),
      ]),
    );
  } finally {
    ancestors.delete(value);
  }
}
