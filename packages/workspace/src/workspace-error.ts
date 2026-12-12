export type WorkspaceErrorCode =
  | 'workspace_not_found'
  | 'invalid_path'
  | 'path_outside_root'
  | 'write_conflict';

export class WorkspaceError extends Error {
  constructor(
    readonly code: WorkspaceErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'WorkspaceError';
  }
}
