import type {
  AcceptanceCriterionId,
  ArtifactId,
  EvidenceId,
  FeatureId,
  IsoDateTime,
  ProjectId,
  RequirementId,
  Sha256Digest,
  TaskId,
} from './ids.js';

export interface ProjectConfig {
  schemaVersion: number;
  project: {
    id: ProjectId;
    name: string;
    profile: string;
    locale: string;
  };
  adapters: {
    primary: string;
    execution: string;
  };
  workflow: {
    approvalRequired: boolean;
    autoAdvance: boolean;
    maxRetries: number;
  };
  context: {
    targetTokens: number;
    maxFiles: number;
    includeSecrets: boolean;
    exclude: string[];
  };
  quality: {
    checks: QualityCheck[];
  };
  policies: {
    allowNetwork: boolean;
    allowExternalWrites: boolean;
    allowAutomaticCommit: boolean;
    allowAutomaticPush: boolean;
  };
  integrations: Record<string, Record<string, unknown>>;
}

export interface WorkspaceManifest {
  schemaVersion: 1;
  frameworkVersion: string;
  files: Array<{
    path: string;
    digest: Sha256Digest;
  }>;
}

export interface QualityCheck {
  id: string;
  executable: string;
  args: string[];
  timeoutMs: number;
  required: boolean;
}

export interface Feature {
  id: FeatureId;
  title: string;
  revision: number;
  status: string;
  specPath: string;
  planPath: string;
  taskPath: string;
  risk: string;
  dependencies: FeatureId[];
}

export interface Requirement {
  id: RequirementId;
  kind: string;
  statement: string;
  priority: string;
  acceptanceIds: AcceptanceCriterionId[];
}

export interface AcceptanceCriterion {
  id: AcceptanceCriterionId;
  requirementIds: RequirementId[];
  scenario: string;
  expected: string;
  verificationMethod: string;
}

export interface Task {
  id: TaskId;
  title: string;
  requirementIds: RequirementId[];
  acceptanceIds: AcceptanceCriterionId[];
  dependencies: TaskId[];
  allowedPaths: string[];
  checks: string[];
  status: string;
  evidenceIds: EvidenceId[];
}

export interface Approval {
  id: string;
  actor: string;
  revisionDigest: Sha256Digest;
  scope: string;
  createdAt: IsoDateTime;
  expiresAt?: IsoDateTime;
  decision: string;
}

export interface RunCheckpoint {
  id: string;
  featureId: FeatureId;
  taskId: TaskId;
  step: string;
  gitHead: string;
  dirtyDigest: Sha256Digest;
  contextDigest: Sha256Digest;
  status: string;
  summary: string;
}

export type EvidenceOutcome = 'pass' | 'fail' | 'skipped' | 'error';

export interface Evidence {
  id: EvidenceId;
  taskId: TaskId;
  type: string;
  commandId: string;
  outcome: EvidenceOutcome;
  exitCode?: number;
  durationMs?: number;
  artifactHash?: Sha256Digest;
  createdAt: IsoDateTime;
  source: string;
}

export interface Artifact {
  id: ArtifactId;
  featureId?: FeatureId;
  type: string;
  path: string;
  sourceRefs: string[];
  digest: Sha256Digest;
  generatorVersion: string;
}

export interface Workflow {
  version: number;
  id: string;
  steps: WorkflowStep[];
  transitions: WorkflowTransition[];
  guardIds: string[];
  role: string;
  requiredInputs: string[];
  requiredOutputs: string[];
}

export interface WorkflowStep {
  id: string;
  requiredInputs: string[];
  requiredOutputs: string[];
}

export interface WorkflowTransition {
  from: string;
  to: string;
  guardIds: string[];
}

export interface SkillManifest {
  name: string;
  version: string;
  description: string;
  digest: Sha256Digest;
  permissions: string[];
  references: string[];
}

export interface AuditEvent {
  id: string;
  eventType: string;
  timestamp: IsoDateTime;
  actor: string;
  correlationId: string;
  outcome: string;
  sanitizedDetails: Record<string, unknown>;
}
