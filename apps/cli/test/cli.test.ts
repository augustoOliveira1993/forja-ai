import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

const workspaceRoot = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../..',
);
const cliEntry = resolve(workspaceRoot, 'apps/cli/dist/index.js');

function runCli(...args: string[]) {
  return spawnSync(process.execPath, [cliEntry, ...args], {
    cwd: workspaceRoot,
    encoding: 'utf8',
  });
}

it('prints help with a successful exit and no stderr output', () => {
  const result = runCli('--help');

  expect(result.status).toBe(0);
  expect(result.stdout).toContain('Usage: forja');
  expect(result.stderr).toBe('');
});

it('prints the package version with a successful exit', () => {
  const result = runCli('--version');

  expect(result.status).toBe(0);
  expect(result.stdout.trim()).toBe('0.1.0');
  expect(result.stderr).toBe('');
});

it('prints parseable JSON only on stdout for version --json', () => {
  const result = runCli('version', '--json');

  expect(result.status).toBe(0);
  expect(JSON.parse(result.stdout)).toEqual({
    name: '@forja-ai/cli',
    version: '0.1.0',
  });
  expect(result.stdout.trim().startsWith('{')).toBe(true);
  expect(result.stderr).toBe('');
});

it('returns exit code 2 for an unknown command and writes the error to stderr', () => {
  const result = runCli('unknown-command');

  expect(result.status).toBe(2);
  expect(result.stdout).toBe('');
  expect(result.stderr).toContain('unknown command');
});
