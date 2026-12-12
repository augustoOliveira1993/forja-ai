import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { expect, it } from 'vitest';
import type { ProjectConfig, WorkspaceManifest } from '../src/index.js';
import { projectConfigSchema, workspaceManifestSchema } from '../src/index.js';

const projectConfig = {
  schemaVersion: 1,
  project: {
    id: 'saldo-em-dia',
    name: 'Saldo em Dia',
    profile: 'standard',
    locale: 'pt-BR',
  },
  adapters: { primary: 'codex', execution: 'assisted' },
  workflow: { approvalRequired: true, autoAdvance: false, maxRetries: 1 },
  context: {
    targetTokens: 10000,
    maxFiles: 30,
    includeSecrets: false,
    exclude: ['.env*', '**/node_modules/**'],
  },
  quality: {
    checks: [
      {
        id: 'lint',
        executable: 'pnpm',
        args: ['lint'],
        timeoutMs: 120000,
        required: true,
      },
    ],
  },
  policies: {
    allowNetwork: false,
    allowExternalWrites: false,
    allowAutomaticCommit: false,
    allowAutomaticPush: false,
  },
  integrations: { mcp: { enabled: false } },
} satisfies ProjectConfig;

const workspaceManifest = {
  schemaVersion: 1,
  frameworkVersion: '0.1.0',
  files: [{ path: 'specs/F001/spec.md', digest: 'a'.repeat(64) }],
} satisfies WorkspaceManifest;

const projectRoot = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../..',
);

it('accepts the documented configuration shape and compiles its public type', () => {
  const parsed: ProjectConfig = projectConfigSchema.parse(projectConfig);

  expect(parsed.project.id).toBe('saldo-em-dia');
  expect(projectConfigSchema.safeParse(projectConfig).success).toBe(true);
});

it('rejects future versions, missing required fields, and unknown nested keys', () => {
  expect(
    projectConfigSchema.safeParse({ ...projectConfig, schemaVersion: 2 })
      .success,
  ).toBe(false);
  expect(
    projectConfigSchema.safeParse({
      ...projectConfig,
      project: { id: 'missing-name' },
    }).success,
  ).toBe(false);
  expect(
    projectConfigSchema.safeParse({
      ...projectConfig,
      project: { ...projectConfig.project, unexpected: true },
    }).success,
  ).toBe(false);
  expect(
    projectConfigSchema.safeParse({ ...projectConfig, unexpected: true })
      .success,
  ).toBe(false);
});

it('rejects invalid field types and ranges', () => {
  expect(
    projectConfigSchema.safeParse({
      ...projectConfig,
      workflow: { ...projectConfig.workflow, maxRetries: -1 },
    }).success,
  ).toBe(false);
  expect(
    projectConfigSchema.safeParse({
      ...projectConfig,
      quality: {
        checks: [
          {
            id: 'lint',
            executable: 'pnpm',
            args: [],
            timeoutMs: 0,
            required: true,
          },
        ],
      },
    }).success,
  ).toBe(false);
});

it('accepts valid manifests and rejects future, incomplete, or unsafe manifests', () => {
  expect(workspaceManifestSchema.safeParse(workspaceManifest).success).toBe(
    true,
  );
  expect(
    workspaceManifestSchema.safeParse({
      ...workspaceManifest,
      schemaVersion: 2,
    }).success,
  ).toBe(false);
  expect(
    workspaceManifestSchema.safeParse({
      schemaVersion: 1,
      frameworkVersion: '0.1.0',
      files: [{ path: '../secret.env', digest: 'a'.repeat(64) }],
    }).success,
  ).toBe(false);
  expect(
    workspaceManifestSchema.safeParse({
      ...workspaceManifest,
      files: [{ path: 'src/index.ts', digest: 'not-a-sha256' }],
    }).success,
  ).toBe(false);
  expect(
    workspaceManifestSchema.safeParse({
      ...workspaceManifest,
      files: [{ path: 'src/index.ts', digest: 'a'.repeat(64), extra: true }],
    }).success,
  ).toBe(false);
});

it('keeps committed JSON Schema files equivalent to the Zod schemas', () => {
  const schemaDirectory = join(projectRoot, 'schemas', 'v1');
  const committedConfigSchema = JSON.parse(
    readFileSync(join(schemaDirectory, 'project-config.schema.json'), 'utf8'),
  ) as unknown;
  const committedManifestSchema = JSON.parse(
    readFileSync(
      join(schemaDirectory, 'workspace-manifest.schema.json'),
      'utf8',
    ),
  ) as unknown;

  expect(committedConfigSchema).toEqual(z.toJSONSchema(projectConfigSchema));
  expect(committedManifestSchema).toEqual(
    z.toJSONSchema(workspaceManifestSchema),
  );
});
