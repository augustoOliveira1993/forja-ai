# Modelo de dados e contratos

IDs estáveis por projeto/feature; gerar próximo ID sob lock e rejeitar colisões no merge. Preferir identificadores `F001`, `REQ-001`, `AC-001`, `T001` no escopo da feature; em referências globais, usar `F001:REQ-001`. Datas ISO 8601 UTC, versão de schema explícita, paths relativos ao workspace. Todos os objetos externos são validados. JSON Schema gerado ou mantido junto aos contratos, com teste de equivalência.

| Entidade | Campos essenciais |
|---|---|
| ProjectConfig | schemaVersion, projectId, name, profile, locale, workflow, quality, adapters, policies |
| Feature | id, title, revision, status, specPath, planPath, taskPath, risk, dependencies |
| Requirement | id, kind, statement, priority, acceptanceIds |
| AcceptanceCriterion | id, requirementIds, scenario, expected, verificationMethod |
| Task | id, title, requirementIds, acceptanceIds, dependencies, allowedPaths, checks, status, evidenceIds |
| Approval | id, actor, revisionDigest, scope, createdAt, expiresAt?, decision |
| Run/Checkpoint | id, featureId, taskId, step, gitHead, dirtyDigest, contextDigest, status, summary |
| Evidence | id, taskId, type, commandId, outcome, exitCode?, durationMs?, artifactHash?, createdAt, source |
| Artifact | id, featureId?, type, path, sourceRefs, digest, generatorVersion |
| Workflow | version, id, steps, transitions, guardIds, role, requiredInputs/Outputs |
| SkillManifest | name, version, description, digest, permissions, references |
| AuditEvent | id, eventType, timestamp, actor, correlationId, outcome, sanitizedDetails |

### 5.1 Exemplo de configuração

```yaml
schemaVersion: 1
project:
  id: saldo-em-dia
  name: Saldo em Dia
  profile: standard
  locale: pt-BR
adapters:
  primary: codex
  execution: assisted
workflow:
  approvalRequired: true
  autoAdvance: false
  maxRetries: 1
context:
  targetTokens: 10000
  maxFiles: 30
  includeSecrets: false
  exclude: ['.env*', '**/node_modules/**', '**/dist/**', '**/*.pem']
quality:
  checks:
    - id: lint
      executable: pnpm
      args: [lint]
      timeoutMs: 120000
      required: true
    - id: test
      executable: pnpm
      args: [test]
      timeoutMs: 300000
      required: true
policies:
  allowNetwork: false
  allowExternalWrites: false
  allowAutomaticCommit: false
  allowAutomaticPush: false
integrations:
  mcp: { enabled: false }
```

Configuração global fornece defaults; projeto versionado pode restringir políticas; overrides de CLI são efêmeros e não relaxam controles obrigatórios. Permissões efetivas são interseção da política organizacional/projeto e limites da sessão. `allowNetwork` indica intenção de política: sem sandbox capaz de impor rede, recusar execução que exija isolamento ou reportar limitação; não prometer bloqueio real por YAML. Em Windows, resolução de executáveis e shims deve evitar interpolação de shell e ser testada.

### 5.2 Exemplo de tarefas canônicas

```yaml
schemaVersion: 1
featureId: F001
revision: 1
tasks:
  - id: T001
    title: Criar contrato de entrada para autenticação
    requirementIds: [REQ-001]
    acceptanceIds: [AC-001]
    dependencies: []
    allowedPaths: ['apps/api/src/auth/**', 'apps/api/test/auth/**']
    checks: [lint, test]
    status: pending
    evidenceIds: []
```

Markdown da spec contém seções com IDs explícitos; parser valida estrutura e referências, não interpreta significado de prosa como certeza. Análise semântica é feita pelo agente e classificada como sugestão/revisão; checagem determinística detecta IDs duplicados, ausência de cobertura, dependências inválidas, hashes desatualizados e documentos faltantes. `tasks.md` é gerado de `tasks.yaml`; alterações manuais na projeção não mudam estado.

### 5.3 Portas da aplicação (contratos conceituais)

```ts
interface WorkspacePort {
  read(relativePath: string): Promise<string>;
  writeAtomic(relativePath: string, data: string, expectedHash?: string): Promise<void>;
  withLock<T>(operation: () => Promise<T>): Promise<T>;
}
interface AgentAdapter {
  id: string;
  detect(): Promise<AgentCapabilities>;
  install(input: InstallRequest): Promise<InstallReport>;
  renderContext(input: ContextBundle): Promise<AgentHandoff>;
  // execução autônoma é capacidade opcional, não exigida no MVP
}
interface CheckRunner {
  run(check: CheckDefinition, scope: ExecutionScope): Promise<Evidence>;
}
interface TaskProvider {
  list(featureId: string): Promise<Task[]>;
  update(input: TaskUpdate, expectedRevision: string): Promise<Task>;
}
```

Tipos acima são rascunhos de interface; detalhar erros discriminados, cancelamento, validação de paths e revisão durante F001–F004. A execução assistida entrega contexto para o agente atual sem iniciar subprocesso de IA nem requerer chave de API. `AgentAdapter` não concede permissões.
