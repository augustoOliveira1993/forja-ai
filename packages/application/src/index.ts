import type { Evidence, Task, TaskId } from '@forja-ai/contracts';

export type { Evidence, Task, TaskId };

export interface WorkspacePort {
  read(relativePath: string): Promise<string>;
  writeAtomic(
    relativePath: string,
    data: string,
    expectedHash?: string,
  ): Promise<void>;
  withLock<T>(operation: () => Promise<T>): Promise<T>;
}

export interface TaskUpdate {
  taskId: TaskId;
  status: string;
  evidenceIds: string[];
}

export interface TaskProvider {
  list(featureId: string): Promise<Task[]>;
  update(input: TaskUpdate, expectedRevision: string): Promise<Task>;
}

export interface CheckDefinition {
  id: string;
  executable: string;
  args: string[];
  timeoutMs: number;
  required: boolean;
}

export interface ExecutionScope {
  root: string;
  allowedPaths: string[];
}

export interface CheckRunner {
  run(check: CheckDefinition, scope: ExecutionScope): Promise<Evidence>;
}
