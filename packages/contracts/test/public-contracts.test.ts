import { expect, it } from 'vitest';
import type { Feature, ProjectConfig, Task } from '../src/index.js';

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
    exclude: ['.env*'],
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

const feature = {
  id: 'F001',
  title: 'Fundação e CLI',
  revision: 1,
  status: 'planned',
  specPath: 'specs/F001/spec.md',
  planPath: 'specs/F001/plan.md',
  taskPath: 'specs/F001/tasks.yaml',
  risk: 'low',
  dependencies: [],
} satisfies Feature;

const task = {
  id: 'T001',
  title: 'Criar contrato',
  requirementIds: ['REQ-001'],
  acceptanceIds: ['AC-001'],
  dependencies: [],
  allowedPaths: ['packages/contracts/**'],
  checks: ['typecheck'],
  status: 'pending',
  evidenceIds: [],
} satisfies Task;

it('compiles and publishes the foundational project, feature, and task contracts', () => {
  expect({
    projectId: projectConfig.project.id,
    featureId: feature.id,
    taskId: task.id,
  }).toEqual({
    projectId: 'saldo-em-dia',
    featureId: 'F001',
    taskId: 'T001',
  });
});
