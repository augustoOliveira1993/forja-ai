import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import type { WorkspacePort } from '@forja-ai/application';
import { resolveSafePath, resolveWorkspaceRoot } from './paths.js';
import { WorkspaceError } from './workspace-error.js';

export class FileSystemWorkspace implements WorkspacePort {
  private lockTail: Promise<void> = Promise.resolve();

  private constructor(readonly root: string) {}

  static async open(startDirectory: string): Promise<FileSystemWorkspace> {
    return new FileSystemWorkspace(await resolveWorkspaceRoot(startDirectory));
  }

  resolvePath(relativePath: string): Promise<string> {
    return resolveSafePath(this.root, relativePath);
  }

  async read(relativePath: string): Promise<string> {
    return readFile(await this.resolvePath(relativePath), 'utf8');
  }

  async writeAtomic(
    relativePath: string,
    data: string,
    expectedHash?: string,
  ): Promise<void> {
    const destinationPath = await this.resolvePath(relativePath);
    const existingContent = await this.readExistingFile(destinationPath);

    if (existingContent !== undefined) {
      if (
        expectedHash === undefined ||
        hash(existingContent) !== expectedHash
      ) {
        throw new WorkspaceError(
          'write_conflict',
          'O arquivo mudou ou não possui o hash esperado.',
        );
      }
    } else if (expectedHash !== undefined) {
      throw new WorkspaceError(
        'write_conflict',
        'O arquivo esperado não existe no workspace.',
      );
    }

    const directoryPath = dirname(destinationPath);
    await mkdir(directoryPath, { recursive: true });
    await this.resolvePath(relativePath);

    const temporaryPath = join(
      directoryPath,
      `.${basename(destinationPath)}.${randomUUID()}.tmp`,
    );
    try {
      await writeFile(temporaryPath, data, { encoding: 'utf8', flag: 'wx' });
      await rename(temporaryPath, destinationPath);
    } finally {
      await unlink(temporaryPath).catch((error: unknown) => {
        if (!isNotFoundError(error)) throw error;
      });
    }
  }

  async withLock<T>(operation: () => Promise<T>): Promise<T> {
    const previousLock = this.lockTail;
    let releaseLock: () => void = () => undefined;
    this.lockTail = new Promise<void>((resolveLock) => {
      releaseLock = resolveLock;
    });

    await previousLock;
    try {
      return await operation();
    } finally {
      releaseLock();
    }
  }

  private async readExistingFile(path: string): Promise<Buffer | undefined> {
    try {
      return await readFile(path);
    } catch (error) {
      if (isNotFoundError(error)) return undefined;
      throw error;
    }
  }
}

function hash(data: Buffer): string {
  return createHash('sha256').update(data).digest('hex');
}

function isNotFoundError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'ENOENT'
  );
}
