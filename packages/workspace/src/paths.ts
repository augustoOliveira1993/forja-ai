import { lstat, realpath, stat } from 'node:fs/promises';
import {
  basename,
  dirname,
  isAbsolute,
  join,
  posix,
  relative,
  resolve,
  sep,
  win32,
} from 'node:path';
import { WorkspaceError } from './workspace-error.js';

const workspaceMarker = join('.forja', 'config.yaml');

export async function resolveWorkspaceRoot(
  startDirectory: string,
): Promise<string> {
  let currentDirectory: string;

  try {
    const resolvedStart = await realpath(resolve(startDirectory));
    currentDirectory = (await stat(resolvedStart)).isDirectory()
      ? resolvedStart
      : dirname(resolvedStart);
  } catch {
    throw new WorkspaceError(
      'workspace_not_found',
      'Não foi possível localizar o diretório inicial.',
    );
  }

  while (true) {
    const markerPath = join(currentDirectory, workspaceMarker);

    try {
      const markerInfo = await lstat(markerPath);
      if (!markerInfo.isFile() && !markerInfo.isSymbolicLink()) {
        throw new WorkspaceError(
          'invalid_path',
          'O marcador do workspace não é um arquivo.',
        );
      }

      const realMarkerPath = await realpath(markerPath);
      if (!isWithinRoot(currentDirectory, realMarkerPath)) {
        throw new WorkspaceError(
          'path_outside_root',
          'O marcador do workspace aponta para fora da raiz.',
        );
      }

      if (!(await stat(realMarkerPath)).isFile()) {
        throw new WorkspaceError(
          'invalid_path',
          'O marcador do workspace não é um arquivo regular.',
        );
      }

      return currentDirectory;
    } catch (error) {
      if (error instanceof WorkspaceError) throw error;
      if (!isNotFoundError(error)) throw error;
    }

    const parentDirectory = dirname(currentDirectory);
    if (parentDirectory === currentDirectory) {
      throw new WorkspaceError(
        'workspace_not_found',
        `Nenhum workspace Forja foi encontrado a partir de ${startDirectory}.`,
      );
    }
    currentDirectory = parentDirectory;
  }
}

export async function resolveSafePath(
  rootDirectory: string,
  relativePath: string,
): Promise<string> {
  if (
    relativePath.length === 0 ||
    relativePath.includes('\0') ||
    isAbsolute(relativePath) ||
    posix.isAbsolute(relativePath) ||
    win32.isAbsolute(relativePath) ||
    /^[a-z]:/i.test(relativePath)
  ) {
    throw new WorkspaceError(
      'invalid_path',
      'O caminho deve ser relativo à raiz do workspace.',
    );
  }

  const pathSegments = relativePath.split(/[\\/]/);
  if (pathSegments.some((segment) => segment === '..')) {
    throw new WorkspaceError(
      'invalid_path',
      'O caminho não pode conter segmentos de travessia.',
    );
  }

  const canonicalRoot = await realpath(resolve(rootDirectory));
  const normalizedSegments = pathSegments.filter(
    (segment) => segment !== '' && segment !== '.',
  );
  const candidatePath = resolve(canonicalRoot, ...normalizedSegments);

  if (!isWithinRoot(canonicalRoot, candidatePath)) {
    throw new WorkspaceError(
      'path_outside_root',
      'O caminho solicitado está fora da raiz do workspace.',
    );
  }

  const physicalCandidate =
    await resolveThroughExistingAncestors(candidatePath);
  if (!isWithinRoot(canonicalRoot, physicalCandidate)) {
    throw new WorkspaceError(
      'path_outside_root',
      'O caminho físico escapa da raiz do workspace.',
    );
  }

  return candidatePath;
}

function isWithinRoot(rootDirectory: string, candidatePath: string): boolean {
  const relativePath = relative(rootDirectory, candidatePath);
  return (
    relativePath.length === 0 ||
    (relativePath !== '..' &&
      !relativePath.startsWith(`..${sep}`) &&
      !isAbsolute(relativePath))
  );
}

async function resolveThroughExistingAncestors(
  candidatePath: string,
): Promise<string> {
  let currentPath = candidatePath;
  const missingSegments: string[] = [];

  while (true) {
    try {
      await lstat(currentPath);
    } catch (error) {
      if (!isNotFoundError(error)) throw error;

      const parentPath = dirname(currentPath);
      if (parentPath === currentPath) {
        throw new WorkspaceError(
          'invalid_path',
          'O caminho não possui um ancestral existente.',
        );
      }
      missingSegments.unshift(basename(currentPath));
      currentPath = parentPath;
      continue;
    }

    try {
      const realExistingPath = await realpath(currentPath);
      return resolve(realExistingPath, ...missingSegments);
    } catch {
      throw new WorkspaceError(
        'invalid_path',
        'O caminho atravessa um link simbólico inválido.',
      );
    }
  }
}

function isNotFoundError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'ENOENT'
  );
}
