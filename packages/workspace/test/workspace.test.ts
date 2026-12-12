import { createHash } from 'node:crypto';
import {
  mkdtemp,
  mkdir,
  readFile,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import { basename, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import {
  resolveSafePath,
  resolveWorkspaceRoot,
  FileSystemWorkspace,
  WorkspaceError,
} from '../src/index.js';

const temporaryRoot = resolve(process.cwd(), '.tmp');
let fixtureDirectory = '';
let workspaceRoot = '';
let outsideRoot = '';

beforeEach(async () => {
  await mkdir(temporaryRoot, { recursive: true });
  fixtureDirectory = await mkdtemp(join(temporaryRoot, 'forja-workspace-'));
  workspaceRoot = join(fixtureDirectory, 'project');
  outsideRoot = join(fixtureDirectory, 'outside');
  await mkdir(join(workspaceRoot, '.forja'), { recursive: true });
  await mkdir(outsideRoot, { recursive: true });
  await writeFile(
    join(workspaceRoot, '.forja', 'config.yaml'),
    'schemaVersion: 1\n',
    'utf8',
  );
  await writeFile(join(outsideRoot, 'secret.txt'), 'outside', 'utf8');
});

afterEach(async () => {
  const relativeFixturePath = relative(
    temporaryRoot,
    resolve(fixtureDirectory),
  );
  if (
    fixtureDirectory.length === 0 ||
    isAbsolute(relativeFixturePath) ||
    relativeFixturePath.startsWith(`..${sep}`) ||
    relativeFixturePath === '..' ||
    !basename(fixtureDirectory).startsWith('forja-workspace-')
  ) {
    throw new Error('Recusa de limpeza de fixture fora de .tmp/.');
  }
  await rm(fixtureDirectory, { recursive: true, force: true });
});

it('finds a workspace root by its marker from a nested directory', async () => {
  const nestedDirectory = join(workspaceRoot, 'packages', 'example');
  await mkdir(nestedDirectory, { recursive: true });

  expect(await resolveWorkspaceRoot(nestedDirectory)).toBe(workspaceRoot);
  expect((await FileSystemWorkspace.open(nestedDirectory)).root).toBe(
    workspaceRoot,
  );
});

it('reports a missing workspace marker', async () => {
  const nonWorkspace = join(fixtureDirectory, 'not-a-workspace');
  await mkdir(nonWorkspace);

  await expect(resolveWorkspaceRoot(nonWorkspace)).rejects.toMatchObject({
    code: 'workspace_not_found',
  } satisfies Partial<WorkspaceError>);
});

it('rejects traversal and absolute paths from either platform', async () => {
  await expect(
    resolveSafePath(workspaceRoot, '../outside/secret.txt'),
  ).rejects.toMatchObject({
    code: 'invalid_path',
  });
  await expect(
    resolveSafePath(workspaceRoot, join(outsideRoot, 'secret.txt')),
  ).rejects.toMatchObject({
    code: 'invalid_path',
  });
  await expect(
    resolveSafePath(workspaceRoot, 'C:\\outside\\secret.txt'),
  ).rejects.toMatchObject({
    code: 'invalid_path',
  });
});

it('rejects a path that escapes through a symlink or junction', async () => {
  const escapeLink = join(workspaceRoot, 'escape');
  await symlink(
    outsideRoot,
    escapeLink,
    process.platform === 'win32' ? 'junction' : 'dir',
  );

  await expect(
    resolveSafePath(workspaceRoot, 'escape/secret.txt'),
  ).rejects.toMatchObject({
    code: 'path_outside_root',
  });
});

it('reads and atomically writes only inside the workspace with an expected hash for updates', async () => {
  const workspace = await FileSystemWorkspace.open(workspaceRoot);
  await workspace.writeAtomic('generated/result.txt', 'initial');
  expect(await workspace.read('generated/result.txt')).toBe('initial');

  await expect(
    workspace.writeAtomic('generated/result.txt', 'overwrite'),
  ).rejects.toMatchObject({
    code: 'write_conflict',
  });

  const expectedHash = createHash('sha256').update('initial').digest('hex');
  await workspace.writeAtomic('generated/result.txt', 'updated', expectedHash);
  expect(
    await readFile(join(workspaceRoot, 'generated', 'result.txt'), 'utf8'),
  ).toBe('updated');
});

it('serializes operations held by the same workspace lock', async () => {
  const workspace = await FileSystemWorkspace.open(workspaceRoot);
  const events: string[] = [];

  await Promise.all([
    workspace.withLock(async () => {
      events.push('first:start');
      await new Promise<void>((resolveLock) => setTimeout(resolveLock, 10));
      events.push('first:end');
    }),
    workspace.withLock(async () => {
      events.push('second:start');
      events.push('second:end');
    }),
  ]);

  expect(events).toEqual([
    'first:start',
    'first:end',
    'second:start',
    'second:end',
  ]);
});
