import { z } from 'zod';

const qualityCheckSchema = z.strictObject({
  id: z.string().min(1),
  executable: z.string().min(1),
  args: z.array(z.string()),
  timeoutMs: z.number().int().positive(),
  required: z.boolean(),
});

const relativeFilePathPattern =
  /^(?!\/)(?![A-Za-z]:)(?!.*\\)(?!.*(?:^|\/)\.{1,2}(?:\/|$))(?!.*\/$).+$/;

export const projectConfigSchema = z.strictObject({
  schemaVersion: z.literal(1),
  project: z.strictObject({
    id: z.string().min(1),
    name: z.string().min(1),
    profile: z.string().min(1),
    locale: z.string().min(1),
  }),
  adapters: z.strictObject({
    primary: z.string().min(1),
    execution: z.string().min(1),
  }),
  workflow: z.strictObject({
    approvalRequired: z.boolean(),
    autoAdvance: z.boolean(),
    maxRetries: z.number().int().nonnegative(),
  }),
  context: z.strictObject({
    targetTokens: z.number().int().positive(),
    maxFiles: z.number().int().positive(),
    includeSecrets: z.boolean(),
    exclude: z.array(z.string()),
  }),
  quality: z.strictObject({
    checks: z.array(qualityCheckSchema),
  }),
  policies: z.strictObject({
    allowNetwork: z.boolean(),
    allowExternalWrites: z.boolean(),
    allowAutomaticCommit: z.boolean(),
    allowAutomaticPush: z.boolean(),
  }),
  integrations: z.record(z.string(), z.strictObject({ enabled: z.boolean() })),
});

export const workspaceManifestSchema = z.strictObject({
  schemaVersion: z.literal(1),
  frameworkVersion: z.string().min(1),
  files: z.array(
    z.strictObject({
      path: z.string().regex(relativeFilePathPattern),
      digest: z.string().regex(/^[a-f0-9]{64}$/),
    }),
  ),
});

export type ProjectConfigV1 = z.infer<typeof projectConfigSchema>;
export type WorkspaceManifestV1 = z.infer<typeof workspaceManifestSchema>;
