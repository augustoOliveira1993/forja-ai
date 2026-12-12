import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

interface PackageManifest {
  dependencies?: Record<string, string>;
}

const packageDirectory = dirname(dirname(fileURLToPath(import.meta.url)));
const coreManifest = readManifest(join(packageDirectory, 'package.json'));
const contractsManifest = readManifest(
  join(packageDirectory, '../contracts/package.json'),
);
const applicationManifest = readManifest(
  join(packageDirectory, '../application/package.json'),
);

function readManifest(path: string): PackageManifest {
  return JSON.parse(readFileSync(path, 'utf8')) as PackageManifest;
}

function listSourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return listSourceFiles(path);
    return entry.isFile() && path.endsWith('.ts') && !path.endsWith('.test.ts')
      ? [path]
      : [];
  });
}

it('keeps package dependencies pointed inward', () => {
  expect(contractsManifest.dependencies).toEqual({ zod: '4.6.7' });
  expect(coreManifest.dependencies).toEqual({
    '@forja-ai/contracts': 'workspace:*',
  });
  expect(applicationManifest.dependencies).toEqual({
    '@forja-ai/contracts': 'workspace:*',
    '@forja-ai/core': 'workspace:*',
  });
});

it('keeps infrastructure imports out of the domain core', () => {
  const forbiddenImports =
    /(?:\bfrom\s*|\bimport\s*|\brequire\s*\()\s*['"](?:node:[^'"]+|@forja-ai\/(?:application|workspace|cli)(?:\/[^'"]*)?|(?:fs|path|os|child_process|net|http|https|crypto|process)(?:\/[^'"]*)?)['"]/;
  const violations = listSourceFiles(join(packageDirectory, 'src')).flatMap(
    (path) => {
      const source = readFileSync(path, 'utf8');
      return forbiddenImports.test(source) ? [path] : [];
    },
  );

  expect(violations).toEqual([]);
});
