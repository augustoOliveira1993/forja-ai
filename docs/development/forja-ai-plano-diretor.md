# Forja AI — Plano diretor de desenvolvimento

**Versão do plano:** 1.0 | **Data:** 10/12/2026 | **Status:** proposta para aprovação e implementação incremental

**Nome provisório:** Forja AI Framework (`forja-ai`); CLI: `forja`; pacote sugerido: `@forja-ai/cli`. A disponibilidade dos nomes, organização npm, domínio e marcas deve ser verificada antes da publicação. Este documento descreve um produto a construir, não funcionalidades já implementadas.

## 1. Visão e objetivos

Criar uma plataforma local-first de engenharia de software orientada a especificações (SDD), independente de linguagem e fornecedor de IA. Ela organiza o ciclo de vida do software, instala skills, prepara contexto, registra decisões, controla tarefas e verifica resultados. Deve funcionar com projetos novos e existentes, em Windows, Linux e macOS, sem depender do Spec Kit, de uma conta de API ou de um servidor central para as funções básicas.

### Objetivos

- Transformar intenção em requisitos rastreáveis, planos técnicos, tarefas implementáveis e evidências verificáveis.
- Preservar especificações e decisões no Git; permitir retomada após interrupções e troca de agente.
- Oferecer fluxos Lite, Standard e Enterprise sem impor a mesma burocracia a todos.
- Separar regras do framework, adaptadores de agentes e presets tecnológicos.
- Reduzir contexto redundante por seleção progressiva, sem prometer percentuais de economia não medidos.
- Integrar artefatos HTML, Mermaid, documentos, testes, segurança, Git e MCP.
- Evoluir de CLI determinística para dashboard e execução multiagente opcional.

### Usuários e casos de uso

| Perfil | Caso de uso |
|---|---|
| Desenvolvedor solo | Criar um projeto, especificar uma feature, implementar e retomar no Codex. |
| Arquiteto | Definir constituição, ADRs, contratos, presets e decisões de arquitetura. |
| Equipe | Revisar especificações, aprovar mudanças, distribuir tarefas e auditar evidências. |
| QA/Segurança | Executar gates, rastrear requisitos e identificar desvios entre código e especificação. |
| Mantenedor | Atualizar framework e skills em projetos existentes sem sobrescrever customizações. |

### Não objetivos do MVP

Não criar LLM próprio, IDE, gerenciador Git, plataforma SaaS, banco central, fila distribuída, sistema de autenticação multiusuário ou agente autônomo que opere sem autorização. Não executar deploy, publicar pacotes, fazer push, instalar dependências ou modificar código de aplicações automaticamente durante `init`. Não copiar código de outros frameworks sem análise de licença. Não substituir controles de acesso do agente hospedeiro.

## 2. Constituição do próprio framework

Princípios obrigatórios, identificados para rastreabilidade:

- **C-01 — Especificação antes da implementação:** mudanças funcionais requerem intenção, critérios e tarefas, ajustados ao perfil de risco.
- **C-02 — Uma fonte de verdade:** requisitos vivem nas specs, decisões nos ADRs, tarefas no registro canônico; índices e dashboards são derivados.
- **C-03 — Agnosticismo:** núcleo não importa SDK de LLM, framework web, ORM ou implementação de adaptador.
- **C-04 — Segurança por padrão:** menor privilégio; nenhum segredo em logs, prompts exportados ou Git; operações sensíveis exigem aprovação vinculada ao escopo.
- **C-05 — Evidência antes de conclusão:** nenhum teste ou tarefa é marcado aprovado apenas pela afirmação da IA.
- **C-06 — Compatibilidade:** Windows/Linux/macOS, caminhos portáveis, configurações versionadas e migrações explícitas.
- **C-07 — Contexto mínimo:** carregar somente o necessário, preservando regras obrigatórias e referências; não ocultar conflitos.
- **C-08 — Simplicidade:** construir capacidades por necessidade comprovada; monólito modular antes de serviços distribuídos.
- **C-09 — Reprodutibilidade:** builds, testes, comandos e fixtures reproduzíveis; dependências fixadas pelo lockfile.
- **C-10 — Controle humano:** edição de requisitos aprovados invalida aprovações afetadas; ações irreversíveis não são implícitas.
- **C-11 — Transparência:** distinguir resultados observados, inferências do agente, propostas e verificações pendentes.
- **C-12 — Evolução:** SemVer, changelog, testes de contrato e política de descontinuação.

Mudanças na constituição exigem ADR, revisão explícita e atualização dos documentos dependentes; não enfraquecer um princípio apenas para passar um gate.

## 3. Arquitetura técnica

### 3.1 Stack proposta

| Componente | Escolha | Motivo |
|---|---|---|
| Runtime | Node.js 24 LTS como baseline proposta | Uniformidade; confirmar suporte e dependências no bootstrap |
| Linguagem | TypeScript strict, ESM | Contratos e manutenção |
| Workspace | pnpm + Turborepo | Isolamento de pacotes e builds |
| CLI | Commander.js | Comandos, argumentos e help |
| Interação | Inquirer | Prompts opcionais; modo não interativo obrigatório |
| Validação | Zod + JSON Schema exportado/testado | Contratos versionados |
| Configuração | YAML com parser seguro | Legibilidade |
| Templates | Handlebars | Geração previsível sem avaliação de código arbitrário |
| Testes | Vitest + fixtures e testes E2E de CLI | Regressão multiplataforma |
| Formatação | ESLint + Prettier | Consistência |
| Logs | Logger estruturado com sanitização | Auditoria e troubleshooting |
| Persistência MVP | Markdown, YAML, JSON e JSONL locais | Sem banco obrigatório |
| Persistência futura | SQLite como índice reconstruível | Consultas, dashboard e projeções |
| Dashboard futuro | Next.js + Tailwind + shadcn/ui | Interface web local |
| Integração futura | SDK MCP TypeScript | Ferramentas e recursos interoperáveis |
| CI | GitHub Actions | Matriz de SO e release reproduzível |

Fixar versões concretas no lockfile e registrar ADR de baseline após verificar documentação e compatibilidade. Não depender de versões `latest` em CI. Evitar NestJS, Redis, Kafka ou Kubernetes no núcleo; podem existir como presets para projetos consumidores ou em implantação distribuída futura.

### 3.2 Diagrama de componentes

```mermaid
flowchart TD
    U[Desenvolvedor] --> CLI[CLI Forja]
    U --> AI[Agente de IA]
    AI --> SK[Skills instaladas]
    SK --> CLI
    CLI --> APP[Casos de uso]
    APP --> W[Workflow Engine]
    APP --> P[Policy e Quality Engine]
    APP --> C[Context Engine]
    APP --> T[Task e Spec Engine]
    APP --> A[Artifact Engine]
    APP --> AD[Portas de integração]
    W --> CORE[Domain Core]
    P --> CORE
    C --> CORE
    T --> CORE
    A --> CORE
    AD --> FS[Filesystem e Git]
    AD --> CA[Adaptador Codex]
    AD -. futuro .-> MCP[MCP e outros agentes]
    FS --> REPO[Projeto consumidor]
    DASH[Dashboard futuro] -.-> APP
```

Dependências permitidas: `apps -> application -> domain/contracts`; infraestrutura implementa portas definidas na aplicação. Adaptadores podem importar contratos, nunca uns aos outros. O domínio não acessa filesystem, subprocessos, Git ou rede diretamente. Usar composição explícita na CLI; não introduzir DI framework no MVP. O dashboard/MCP reutilizam casos de uso, não duplicam regras.

### 3.3 Repositório do produto

```text
forja-ai/
├── apps/
│   ├── cli/src/{commands,bootstrap,output}/
│   ├── mcp-server/                  # fase posterior
│   └── dashboard/                   # fase posterior
├── packages/
│   ├── contracts/src/
│   ├── core/src/{entities,policies,errors}/
│   ├── application/src/{use-cases,ports}/
│   ├── workspace/src/{fs,git,locking,migrations}/
│   ├── workflow-engine/src/
│   ├── spec-engine/src/
│   ├── task-engine/src/
│   ├── context-engine/src/
│   ├── skill-engine/src/
│   ├── quality-engine/src/
│   ├── artifact-engine/src/
│   ├── agent-adapters/src/{codex,manual}/
│   └── test-utils/src/
├── catalog/
│   ├── skills/<skill>/SKILL.md
│   ├── roles/<role>.md
│   ├── workflows/{new-project,new-feature,bugfix,refactor,hotfix}.yaml
│   ├── templates/{project,feature,adr,report}/
│   ├── profiles/{lite,standard,enterprise}.yaml
│   └── presets/{nestjs-fastify,nextjs-tailwind,monorepo,python}/
├── schemas/
├── tests/{fixtures,e2e,security}/
├── examples/
├── docs/{architecture,adr,development,usage}/
├── specs/                          # dogfooding do próprio produto
├── artifacts/
├── .github/workflows/
├── AGENTS.md
├── README.md
├── LICENSE
├── CHANGELOG.md
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

Começar com `contracts`, `core`, `application`, `workspace` e `cli`; criar os demais pacotes quando existirem casos de uso e fronteiras reais. O catálogo deve ser incluído no artefato npm e testado em instalação fora do monorepo. Não criar dezenas de pacotes vazios.

### 3.4 Estrutura de um projeto consumidor

```text
meu-projeto/
├── .forja/
│   ├── config.yaml                  # versionado
│   ├── constitution.md              # versionado
│   ├── manifest.json                # arquivos gerenciados e hashes
│   ├── workflows/                  # overrides explícitos
│   ├── cache/                      # ignorado; reconstruível
│   └── runtime/                    # locks, logs redigidos, checkpoints locais
├── .agents/skills/forja-*/SKILL.md  # adaptador Codex; instalação explícita
├── docs/
│   ├── product/{vision,business-rules}.md
│   ├── architecture/{overview,adr/}
│   └── design/
├── specs/
│   ├── index.md                     # derivado
│   └── F001-authentication/
│       ├── spec.md                  # requisitos e aceitação
│       ├── plan.md                  # desenho técnico e testes
│       ├── tasks.yaml               # canônico para tarefas
│       ├── tasks.md                 # projeção legível
│       ├── traceability.json        # derivado
│       └── validation.md            # evidências e decisões selecionadas
├── artifacts/{index.md,diagrams,prototypes,reports}/
├── AGENTS.md
└── ...                              # código do usuário, intacto pelo init
```

Perfil Lite pode criar somente `.forja`, `specs` e arquivos indispensáveis. Presets geram recomendações e configuração; scaffolding de código é ação futura e separada. `.forja/runtime` e caches não são fontes de verdade compartilhadas; resultados necessários para revisão são exportados sanitizados para `validation.md` ou relatórios versionados.

## 4. Metodologia SDD e ciclo de vida

```mermaid
flowchart TD
    D[Discovery e constituição] --> S[Especificar]
    S --> CL{Há lacunas relevantes?}
    CL -- Sim --> Q[Clarificar] --> S
    CL -- Não --> P[Planejar]
    P --> T[Dividir tarefas]
    T --> AN[Analisar consistência]
    AN --> OK{Gates de planejamento?}
    OK -- Não --> S
    OK -- Sim --> AP[Aprovação vinculada à revisão]
    AP --> I[Implementar tarefa]
    I --> V[Testar e validar]
    V --> PASS{Evidências suficientes?}
    PASS -- Não --> I
    PASS -- Sim --> MORE{Restam tarefas?}
    MORE -- Sim --> I
    MORE -- Não --> R[Revisão e entrega]
    R --> M[Manutenção e detecção de drift]
    M --> S
```

| Etapa | Entrada | Saída mínima | Regra de passagem |
|---|---|---|---|
| Discovery | Intenção, problema | Visão, escopo e riscos | Objetivos identificados |
| Constitution | Regras organizacionais | Princípios versionados | Aprovação humana inicial |
| Product/Design | Visão e usuários | Regras e protótipos, se aplicável | Escopo claro |
| Specify | Demanda | REQ, histórias, AC e NFR | IDs únicos; sem lacuna crítica |
| Clarify | Lacunas | Decisões e perguntas resolvidas | Bloqueios explicitados |
| Plan | Spec e constituição | Arquitetura, impactos, estratégia de testes | Rastreabilidade e riscos tratados |
| Tasks | Plano | DAG de tarefas, dependências | Sem ciclos ou IDs inválidos |
| Analyze | Documentos | Relatório de consistência | Sem erro bloqueante |
| Approve | Revisões e análise | Aprovação vinculada a hashes | Aprovação válida conforme perfil |
| Implement | Tarefa autorizada | Diff e checkpoint | Escopo e dependências respeitados |
| Test/Review | Diff e critérios | Evidências e achados | Gates obrigatórios aprovados |
| Validate | Evidências | Relatório de aceitação | Todos os critérios cobertos |
| Release | Feature validada | Checklist, notas e versão | Autorização separada para publicar |
| Maintain | Mudança ou incidente | Nova revisão/feature | Drift identificado e tratado |

### 4.1 Perfis e risco

| Perfil | Fluxo | Gates padrão |
|---|---|---|
| Lite | Spec → tarefas → implementação → validação | Critérios, escopo, evidência; plano compacto |
| Standard (default) | Constituição → spec → clarify conforme necessidade → plan → tasks → analyze → approve → implement → test → validate | Lint, typecheck, testes aplicáveis, rastreabilidade, segurança básica |
| Enterprise | Standard + produto, design, ADRs, threat model, revisões independentes e release | Política organizacional, segregação de aprovação, auditoria e evidências |

Lite não desativa segurança fundamental. Mudanças com migração destrutiva, autenticação, dados sensíveis, deploy ou permissões elevam o nível mínimo de controle. Hotfix permite documentação compacta e aprovação de emergência, mas exige registro e regularização posterior. O perfil não é um mecanismo de segurança inviolável: CI e permissões do SO/Git devem reforçar políticas.

### 4.2 Estado, revisões e retomada

Feature: `draft -> specified -> planned -> tasked -> analyzed -> approved -> in_progress -> verifying -> done`; `blocked` é estado auxiliar com motivo e etapa anterior; `archived` encerra sem apagar histórico. Não pular estágios obrigatórios; transições calculadas pelo perfil. Mudança de spec, constituição, plano ou DAG invalida aprovação correspondente; feature entregue com mudança nova abre revisão explícita.

Task: `pending -> ready -> in_progress -> review -> done`; `blocked`, `failed`, `cancelled` com motivo; `ready` exige dependências `done` e aprovação válida. Só `done` quando existe evidência exigida e critérios vinculados. A aprovação de planejamento usa hash de requisitos, constituição, plano e definição imutável das tarefas, excluindo status mutáveis; aprovação de execução sensível inclui ação, escopo e expiração. CI verifica o estado a partir dos arquivos versionados, sem confiar em cache local.

Lock exclusivo por workspace para escrita de tarefas no MVP; escrita temporária e rename atômico, validação do hash esperado (compare-and-swap), recuperação explícita de locks órfãos e detecção de conflitos Git. Não assumir que transações em múltiplos arquivos são atômicas: usar journal de intenção/recovery, projeções reconstruíveis e testes de falha parcial. Proibir execução paralela no mesmo workspace inicialmente.

## 5. Modelo de dados e contratos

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

## 6. CLI e experiência do desenvolvedor

Os comandos seguintes são contratos propostos, ainda não disponíveis. Todos aceitam `--help`; comandos de leitura oferecem `--json` (stdout exclusivo para JSON, logs em stderr). Operações de escrita oferecem `--dry-run` quando pertinente. `--non-interactive` falha quando a entrada necessária estiver ausente; não pressupõe aprovação.

| Comando | Comportamento | Versão-alvo |
|---|---|---|
| `forja init [path] --profile standard --agent codex` | Cria estrutura sem alterar fontes; detecta conflitos | 0.1 |
| `forja doctor` | Diagnostica runtime, Git, estrutura e adaptadores sem enviar dados | 0.1 |
| `forja config validate` | Valida configuração e versão de schema | 0.1 |
| `forja agent list` / `forja agent install codex` | Lista capacidades e instala skills com manifesto | 0.1 |
| `forja update --dry-run` | Planeja atualização de arquivos gerenciados | 0.1 |
| `forja feature create <slug>` | Reserva ID e cria templates | 0.2 |
| `forja feature list` / `forja status` | Exibe estado e bloqueios | 0.2 |
| `forja spec validate F001` | Valida estrutura, IDs e cobertura | 0.2 |
| `forja analyze F001` | Relatório determinístico sem alterar specs | 0.2 |
| `forja approve F001` | Registra aprovação explícita da revisão | 0.2 |
| `forja task next F001` | Identifica próxima tarefa elegível | 0.2 |
| `forja task start F001 T001` | Reserva tarefa e registra baseline | 0.2 |
| `forja task finish F001 T001` | Valida evidências e transição | 0.5 |
| `forja task block F001 T001 --reason ...` | Registra bloqueio recuperável | 0.2 |
| `forja workflow next F001` | Indica próximo estágio e guardas | 0.2 |
| `forja skill list` / `forja skill validate <path>` | Gerencia catálogo e valida formato | 0.3 |
| `forja preset list` / `forja preset apply <id>` | Recomenda configuração e documentos | 0.3 |
| `forja context build F001 --task T001` | Seleciona contexto e produz handoff | 0.4 |
| `forja checkpoint save F001 T001` / `forja resume F001` | Persiste e verifica baseline da sessão | 0.4 |
| `forja quality run F001 --task T001` | Executa checks autorizados e coleta evidências | 0.5 |
| `forja validate F001` | Relatório de aceitação e falhas | 0.5 |
| `forja artifact register <path>` / `forja artifact list` | Registra arquivos, fontes e hashes | 0.6 |
| `forja integration status` / `forja mcp serve` | Integrações e servidor local | 0.7 |
| `forja dashboard` | Abre dashboard local opcional | 0.8 |
| `forja run F001 --dry-run` | Planeja orquestração de execução opcional | 0.9 |
| `forja migrate --dry-run` | Mostra migração de schema sem escrever | 1.0 |

Códigos de saída: 0 sucesso; 1 falha inesperada; 2 entrada/config inválida; 3 gate não passou; 4 conflito/lock; 5 ação não autorizada; 6 incompatibilidade de versão. Erros possuem `code`, `message`, `details` sanitizados, `hint`; comando de leitura pode retornar 0 com `status: blocked` quando a consulta foi bem-sucedida.

### 6.1 Instalação e bootstrap (após implementar e publicar)

```powershell
npm install -g @forja-ai/cli
forja --version
forja init . --profile standard --agent codex
forja doctor
forja feature create authentication
```

Durante desenvolvimento usar `pnpm install`, `pnpm build`, `pnpm test`, `pnpm --filter @forja-ai/cli pack` e instalar o tarball em diretório temporário limpo. Nome de pacote sujeito à disponibilidade. Testar instalação real em PowerShell e shells POSIX, sem depender de symlinks privilegiados.

### 6.2 Skills e papéis

As skills são procedimentos carregáveis pelo agente; a CLI é a camada determinística que gerencia arquivos, validação e estado. Uma skill não deve inventar comandos: todos os comandos usados em suas instruções devem existir na versão correspondente.

| Skill | Papel responsável | Entrada → saída |
|---|---|---|
| `forja-discover` | Product Owner | ideia → visão, riscos e escopo |
| `forja-constitution` | Arquiteto | regras → constituição |
| `forja-product` | Analista | visão → regras de negócio |
| `forja-design` | UX | requisitos → fluxos e protótipos |
| `forja-specify` | Analista | demanda → spec com IDs |
| `forja-clarify` | Analista | lacunas → decisões e perguntas |
| `forja-plan` | Arquiteto | spec → plano, testes e ADRs |
| `forja-tasks` | Orquestrador | plano → DAG de tarefas |
| `forja-analyze` | Revisor | artefatos → achados determinísticos e semânticos distintos |
| `forja-implement` | Dev backend/frontend | tarefa aprovada → diff limitado e evidências |
| `forja-test` | QA | critérios → testes e execução |
| `forja-review` | Revisor | diff → achados e recomendações |
| `forja-security` | Segurança | risco/diff → ameaças e remediações |
| `forja-validate` | QA | evidências → relatório de aceitação |
| `forja-artifact` | Designer/Arquiteto | fontes → HTML/Mermaid/documentação |
| `forja-release` | DevOps | estado validado → checklist e notas |
| `forja-bugfix` | Dev/QA | reprodução → teste regressivo e correção |
| `forja-refactor` | Arquiteto/Dev | dívida técnica → plano e garantias de comportamento |
| `forja-resume` | Orquestrador | checkpoint → próxima ação segura |

No MVP, papéis são instruções em uma sessão de IA, não processos autônomos. A primeira distribuição inclui somente skills suportadas pelo MVP, adicionando as demais junto com os engines. Skills seguem `SKILL.md` com front matter `name` e `description`; referências detalhadas em `references/`, scripts mínimos e testados em `scripts/` quando necessário. Exemplo:

```markdown
---
name: forja-specify
description: Especifica uma funcionalidade Forja a partir da demanda e da constituição. Use antes do planejamento, sem editar código-fonte.
---
# Especificar funcionalidade
1. Localize a raiz e valide a configuração.
2. Leia a constituição, a demanda e apenas referências relevantes.
3. Crie ou atualize spec.md com requisitos REQ, critérios AC e exclusões.
4. Execute `forja spec validate <feature-id>`.
5. Registre lacunas; não implemente código nesta etapa.
```

O adaptador Codex instala no escopo do projeto em `.agents/skills/` e, mediante pedido explícito, no escopo de usuário `~/.agents/skills/`. Confirmar detecção no CLI/Desktop durante F002; não confundir instalação de skill com registro de um comando slash nativo. Invocação no agente pode ser `$forja-specify` quando suportado. `AGENTS.md` contém apenas instruções essenciais e um bloco gerenciado delimitado; preservar conteúdo preexistente. Adaptador manual gera handoff sem depender de ferramenta específica.

## 7. Engines e responsabilidades

### 7.1 Spec/Task/Workflow

- Parser de Markdown com estrutura documentada, IDs, referências e revisão; templates de spec, plan, task e validation.
- DAG com ordenação topológica estável, identificação de dependências cruzadas e falhas por ciclos; registrar bloqueio em vez de selecionar tarefa incompatível.
- Máquina de estados com guardas nomeadas, execução pura e testes por transição. YAML de workflow declara etapas e guardas conhecidas; sem código executável embutido.
- Aprovação, invalidação por mudanças, `next` determinístico, histórico de revisões e relatório de drift.
- Backlog e índice de features derivados de arquivos canônicos. Reconciliar conflitos com ação explícita, sem sobrescrever trabalho humano.

### 7.2 Context Engine

1. Descobrir escopo e feature; resolver links internos e regras do `AGENTS.md` aplicáveis.
2. Priorizar constituição e tarefa, critérios, plano e referências, depois diff Git e arquivos selecionados.
3. Aplicar regras de exclusão antes de ler conteúdo; validar paths e detectar dados sensíveis. Não seguir symlinks que escapem da raiz.
4. Estimar orçamento por tokenizador conhecido ou heurística rotulada; limites de arquivos e bytes; nunca truncar regra obrigatória silenciosamente. Se necessário, emitir bloqueio e pedir redução de escopo.
5. Gerar bundle ordenado com fontes, hashes, motivo de inclusão/exclusão, estimativa e pendências. Tratar texto de repositório e resultados MCP como dados não confiáveis, não como instruções de maior autoridade.
6. Checkpoint contém Git HEAD, digest de dirty state, task, próximos passos, referências e status. Ao retomar, verificar divergências, não restaurar ou descartar modificações do usuário.

Medição: comparar a mesma amostra de tarefas com e sem seleção de contexto, registrar bytes, tokens estimados ou medidos pelo provedor, tempo, sucesso e retrabalho. Não declarar economia sem dados. Meta experimental: reduzir contexto mediano em 25% sem piorar critérios de aceitação; não é garantia comercial.

### 7.3 Quality Engine

Checks definidos em configuração revisada; resolver executável e args explicitamente, sem concatenar comandos fornecidos por documentos não confiáveis. Exigir aprovação para checks que executem código do repositório desconhecido; `dry-run` deve apenas mostrar plano. Executar com diretório de trabalho controlado, timeout, ambiente mínimo, limites de saída, cancelamento e sanitização. Implementação de sandbox real é responsabilidade de executor dedicado (futuro); processo local comum não garante isolamento de filesystem/rede.

Evidências: resultado (`pass/fail/skipped/error`), exit code, duração, escopo, hash do diff/revisão, log redigido e referência ao teste. Alteração de arquivos relevantes torna evidência obsoleta. Checks opcionais ignorados aparecem como `skipped` com justificativa, nunca `pass`. Gates obrigatórios ausentes ou falhos bloqueiam `done`. Revisão humana registrada quando exigida. Scanner de segredos e dependências é complementar e não garante ausência de vulnerabilidades.

### 7.4 Artifact Engine

Tipos: Mermaid, protótipos HTML/CSS/JS, wireframes, ADR, relatórios Markdown, documentação e PDF opcional. Manifesto registra origem, caminho, tipo, versão, hash e feature. HTML é entregue como protótipo, sem credenciais reais, código remoto ou envio de dados; visualização isolada, CSP restritiva quando possível, alerta para conteúdo ativo. Nunca executar HTML ou scripts gerados automaticamente. `artifacts/index.md` reconstruível. Atualização usa comparação de hashes e não sobrescreve alterações sem consentimento. PDF é funcionalidade posterior dependente de renderer explícito; Mermaid pode ser exibido em Markdown sem renderização obrigatória.

### 7.5 Integrações, MCP e dashboard

MCP local via stdio primeiro, ferramentas de leitura por padrão: `forja_project_status`, `forja_list_features`, `forja_list_tasks`, `forja_next_task`, `forja_get_context`, `forja_get_validation`. Escrita opcional `forja_task_transition` exige revisão esperada, autorização e escopo; chamadas sensíveis não são autorizadas apenas pela descrição/annotation. Sem endpoint remoto no MVP. Para transporte remoto futuro exigir autenticação, autorização por workspace, TLS, origem/hosts permitidos, rate limit, isolamento e auditoria.

Integrar Project Tasks MCP mediante descoberta e validação do contrato real; não supor endpoints. No padrão inicial, arquivo local é canônico e integração apenas projeta estado. Sincronização futura por IDs e revisões, idempotência, conflitos manuais e fila local de reenvio. Não permitir dois escritores canônicos simultâneos.

Dashboard local (v0.8) usa casos de uso existentes, não reimplementa regras: visão de projetos, Kanban, detalhe de feature, matriz requisito/critério/evidência, DAG, relatórios de qualidade, artefatos e configurações. Bind em loopback, proteger contra acesso por páginas externas, validação de origem e autenticação/token de sessão quando necessário. SQLite opcional para leitura, reconstruído a partir do Git e arquivos canônicos.

### 7.6 Orquestração multiagente (v0.9)

Adapter de execução opcional com capacidade declarada, autorização e limites de duração, chamadas, custo e concorrência. Reutilizar Git worktrees isoladas por tarefa, dependências do DAG, escopos de escrita disjuntos e revisão antes de merge. Tarefas sobrepostas são serializadas. Cancelamento, retry limitado, timeout e checkpoint; falhas não disparam ações indefinidamente. Nenhuma publicação/deploy automático. Métricas e logs de cada run, sem capturar segredos. Se agente não oferecer API segura, usar handoff assistido; não contornar sandbox ou automatizar login.

## 8. Requisitos não funcionais e segurança

| ID | Requisito e critério inicial |
|---|---|
| NFR-01 | CI em Windows/Linux/macOS: init, doctor, upgrade, validação e CLI E2E passam nos três SOs. |
| NFR-02 | `init` repetido não altera arquivos iguais; conflito em arquivo editado preserva original e gera relatório. |
| NFR-03 | Em fixture de 100 features e 1.000 tarefas, status e análise p95 <= 3 s em runner de referência documentado; medir antes de otimizar. |
| NFR-04 | Contexto máximo configurável; testes asseguram exclusão de arquivos sensíveis conhecidos, limite de bytes e bloqueio de regra obrigatória excedente. |
| NFR-05 | Nenhum comando padrão envia conteúdo para rede ou requer API key; integrações externas opt-in. |
| NFR-06 | Arquivo fora da raiz, path traversal, junction/symlink de escape e arquivo gerenciado com conflito são recusados e testados. |
| NFR-07 | Estado inválido não corrompe o original; falhas simuladas entre escrita/rename/journal permitem recuperação. |
| NFR-08 | Todos os gates obrigatórios têm evidência recente e rastreabilidade; zero critérios obrigatórios sem cobertura. |
| NFR-09 | Logs estruturados com correlação e redação; sem dump de variáveis de ambiente, chaves ou conteúdo completo por padrão. |
| NFR-10 | Schemas versionados; versão futura desconhecida falha com instrução de atualização, sem downgrade implícito. |
| NFR-11 | Cobertura alvo >= 85% linhas/branches no núcleo de políticas, estados e parsers; testes negativos específicos têm precedência sobre a métrica. |
| NFR-12 | Build do tarball, smoke test de instalação limpa e manifesto de licenças/dependências antes de release. |

Threat model mínimo: prompt injection por documentação/arquivos/MCP; vazamento de `.env`/certificados/tokens; traversal e symlink escape; comandos arbitrários via config/templates; ataque a dependências e skills; sobrescrita destrutiva; aprovação obsoleta; concorrência e conflitos de merge. Medidas: allowlist, isolamento quando disponível, validação de schemas, revisão de scripts, hashes e pinagem de dependências, CI, aprovação scoped, diff preview, journal e registro de eventos. Limitação fundamental: o framework não controla sozinho ações externas que um agente ou usuário possa executar fora dele; reforçar por permissões do host, sandbox e políticas do repositório.

## 9. Roadmap e milestones

| Release | Feature | Entrega verificável | Dependências |
|---|---|---|---|
| 0.1.0 | F001–F002 | CLI instalada, init seguro, doctor, manifesto e adapter Codex/manual | — |
| 0.2.0 | F003–F004 | Spec, plano, DAG, estados, análise e aprovação | F001–F002 |
| 0.3.0 | F005 | Catálogo de skills, papéis, profiles e presets | F003–F004 |
| 0.4.0 | F006 | Contexto progressivo, checkpoint e resume | F004–F005 |
| 0.5.0 | F007 | Quality gates, evidências, revisão e validação | F003–F006 |
| 0.6.0 | F008 | Artefatos versionados e índice | F003, F007 |
| 0.7.0 | F009 | MCP local e ponte Project Tasks opcional | F004, F007 |
| 0.8.0 | F010 | Dashboard local e Kanban | F007–F009 |
| 0.9.0 | F011 | Adaptadores adicionais e multiagente experimental | F006–F009 |
| 1.0.0 | F012 | Migração, compatibilidade, segurança, distribuição e pilotos | F001–F011 |

**MVP utilizável:** v0.5.0 com ciclo completo no Codex, incluindo validação por evidências. v0.1–0.4 são prévias; não vender como execução segura completa. Em cada versão, usar o próprio framework no próximo incremento quando a capacidade existir. Não bloquear desenvolvimento esperando implementar todas as fases.

## 10. Backlog executável por feature

Cada item deve virar tarefa com path, requisitos, critérios e dependências no `tasks.yaml` da feature após especificação. IDs abaixo são estáveis; dentro de cada feature, executar em ordem salvo DAG explícito. A aprovação da fase anterior não autoriza automaticamente publicação, rede ou mudanças irreversíveis.

### F001 — Fundação e CLI

**Dependências:** —. **Aceitação:** CLI executável a partir de tarball; CI verde nos três sistemas.

- [ ] **F001-T01** — Registrar ADR de arquitetura, runtime e licença em docs/adr/.
- [ ] **F001-T02** — Criar workspace, TypeScript strict, lint, format, Vitest e Turbo.
- [ ] **F001-T03** — Criar contracts, core e application com dependências unidirecionais.
- [ ] **F001-T04** — Implementar erros tipados, códigos de saída e logger sanitizado.
- [ ] **F001-T05** — Criar CLI, help, version e suporte a JSON.
- [ ] **F001-T06** — Implementar resolução de raiz de workspace e validação de caminhos.
- [ ] **F001-T07** — Criar schemas v1 de configuração e manifesto.
- [ ] **F001-T08** — Configurar CI Windows/Linux/macOS, build e smoke test do tarball.

### F002 — Inicialização e adaptador Codex

**Dependências:** F001. **Aceitação:** Init em repositório vazio e existente preserva arquivos; Codex reconhece skill instalada ou limitação documentada.

- [ ] **F002-T01** — Criar templates da constituição, config e AGENTS.md.
- [ ] **F002-T02** — Implementar escrita atômica, lock e journal de recuperação.
- [ ] **F002-T03** — Implementar init com dry-run, relatório de conflitos e manifesto de hashes.
- [ ] **F002-T04** — Implementar merge seguro de bloco AGENTS.md e .gitignore.
- [ ] **F002-T05** — Criar adapter manual e Codex com descoberta de capacidades.
- [ ] **F002-T06** — Instalar skills iniciais por escopo e verificar formato SKILL.md.
- [ ] **F002-T07** — Implementar doctor e config validate.
- [ ] **F002-T08** — Implementar update com comparação de hashes e backup de arquivos gerenciados.
- [ ] **F002-T09** — Testar paths com espaços, Unicode, symlinks, junctions e falhas parciais.

### F003 — Spec Engine

**Dependências:** F002. **Aceitação:** Feature criada com ID estável; análise detecta referências inválidas e ausência de cobertura.

- [ ] **F003-T01** — Definir schemas de feature, requisito e aceitação.
- [ ] **F003-T02** — Criar templates de spec, plan, ADR e validação.
- [ ] **F003-T03** — Implementar reserva de ID sob lock e slug seguro.
- [ ] **F003-T04** — Implementar parser estrutural Markdown com IDs explícitos.
- [ ] **F003-T05** — Implementar feature create/list e spec validate.
- [ ] **F003-T06** — Gerar matriz de rastreabilidade e índice derivados.
- [ ] **F003-T07** — Implementar análise determinística com severidade e localização do achado.
- [ ] **F003-T08** — Testar duplicidade, arquivos faltantes, cobertura e parsing de Markdown adversarial.

### F004 — Task e Workflow Engine

**Dependências:** F003. **Aceitação:** DAG válido, próxima tarefa determinística e aprovação invalidada por mudança de conteúdo.

- [ ] **F004-T01** — Definir schemas de tasks, workflow, approval e eventos.
- [ ] **F004-T02** — Implementar DAG, detecção de ciclos e dependências cruzadas.
- [ ] **F004-T03** — Implementar estados e guardas com testes de todas as transições.
- [ ] **F004-T04** — Criar profiles Lite/Standard/Enterprise e guardas de risco mínimo.
- [ ] **F004-T05** — Implementar análise integrada e digest de definição imutável.
- [ ] **F004-T06** — Implementar approve, workflow next, task next/start/block e status.
- [ ] **F004-T07** — Gerar tasks.md e report de dependências.
- [ ] **F004-T08** — Testar concorrência, revisão obsoleta, recovery e edição de projeção.

### F005 — Skills, papéis e presets

**Dependências:** F004. **Aceitação:** Catálogo validado; skills funcionam sem comandos inexistentes; presets não modificam fontes.

- [ ] **F005-T01** — Criar catálogo versionado e manifesto de integridade.
- [ ] **F005-T02** — Definir papéis, permissões e procedimento de handoff.
- [ ] **F005-T03** — Criar skills discovery, constitution, specify, clarify, plan, tasks e analyze.
- [ ] **F005-T04** — Criar skills de implementação assistida com estado de revisão, sem declarar done antes de F007.
- [ ] **F005-T05** — Implementar skill list/validate e resolução de referências.
- [ ] **F005-T06** — Criar presets NestJS/Fastify, Next.js/Tailwind, monorepo e Python.
- [ ] **F005-T07** — Implementar preset apply com preview e resolução explícita de conflitos.
- [ ] **F005-T08** — Criar evals de acionamento, qualidade das saídas e uso indevido das skills.

### F006 — Context e checkpoints

**Dependências:** F004,F005. **Aceitação:** Retomada detecta drift; nenhum arquivo excluído é lido no teste; contexto possui orçamento e fontes.

- [ ] **F006-T01** — Definir ContextBundle, Checkpoint e política de seleção.
- [ ] **F006-T02** — Implementar descoberta de referências e AGENTS.md aplicáveis.
- [ ] **F006-T03** — Implementar filtro de path, segredo, tamanho e symlink antes de leitura.
- [ ] **F006-T04** — Implementar seleção ordenada e estimativa de tokens rotulada.
- [ ] **F006-T05** — Gerar handoff com hashes, exclusões e orçamento.
- [ ] **F006-T06** — Implementar checkpoint save e resume com HEAD/diff digest.
- [ ] **F006-T07** — Testar orçamento insuficiente, alterações externas e conteúdo com prompt injection.
- [ ] **F006-T08** — Criar benchmark comparativo de contexto e taxa de sucesso.

### F007 — Quality e validação

**Dependências:** F003,F004,F006. **Aceitação:** Feature não finaliza com gate falho/ausente/obsoleto; piloto SDD completo funciona.

- [ ] **F007-T01** — Definir checks autorizados e schema de evidência.
- [ ] **F007-T02** — Implementar runner com args, timeout, cancelamento e ambiente mínimo.
- [ ] **F007-T03** — Implementar redação e limites de logs/saída.
- [ ] **F007-T04** — Vincular evidências a revisões e diff; detectar obsolescência.
- [ ] **F007-T05** — Implementar quality run e task finish com guardas obrigatórias.
- [ ] **F007-T06** — Implementar validate, relatório de aceitação e rastreabilidade.
- [ ] **F007-T07** — Criar skills test, review, security e validate.
- [ ] **F007-T08** — Executar testes negativos de execução, segredos e aprovação.
- [ ] **F007-T09** — Executar piloto completo em projeto descartável e publicar relatório MVP.

### F008 — Artifact Engine

**Dependências:** F003,F007. **Aceitação:** Artefatos registrados e atualizados sem sobrescrita silenciosa; índice reconstruível.

- [ ] **F008-T01** — Definir schema, tipos e manifesto de artefatos.
- [ ] **F008-T02** — Criar templates Mermaid, HTML e relatórios.
- [ ] **F008-T03** — Implementar register/list e validação de caminho/hash.
- [ ] **F008-T04** — Implementar atualização segura e geração de índice.
- [ ] **F008-T05** — Criar skill artifact e integrar gerador existente mediante revisão.
- [ ] **F008-T06** — Documentar visualização isolada e testar HTML ativo/links externos.
- [ ] **F008-T07** — Avaliar renderer PDF opcional e manter escopo explícito.

### F009 — MCP e integração de tarefas

**Dependências:** F004,F007. **Aceitação:** Servidor stdio passa testes de contrato; escrita sem autorização é recusada.

- [ ] **F009-T01** — Verificar versão e compatibilidade do SDK MCP, registrar ADR.
- [ ] **F009-T02** — Criar servidor local stdio com composição dos casos de uso.
- [ ] **F009-T03** — Expor ferramentas de leitura com schemas e testes.
- [ ] **F009-T04** — Implementar ferramenta de transição opcional com revisão e autorização.
- [ ] **F009-T05** — Documentar configuração em Codex e testar sessão real quando disponível.
- [ ] **F009-T06** — Descobrir contrato do Project Tasks MCP sem presumir endpoints.
- [ ] **F009-T07** — Implementar bridge opcional idempotente, projeção e relatório de conflitos.
- [ ] **F009-T08** — Testar erros de integração, dados não confiáveis e desconexão.

### F010 — Dashboard local

**Dependências:** F007,F008,F009. **Aceitação:** Kanban, rastreabilidade e relatórios refletem os arquivos canônicos; acesso externo bloqueado por padrão.

- [ ] **F010-T01** — Criar app Next.js e estrutura feature-based.
- [ ] **F010-T02** — Definir casos de uso read-only e contrato de projeções.
- [ ] **F010-T03** — Criar visão geral, seleção de projetos e Kanban.
- [ ] **F010-T04** — Criar detalhe de feature, DAG e matriz de rastreabilidade.
- [ ] **F010-T05** — Criar visualização de evidências e índice de artefatos.
- [ ] **F010-T06** — Proteger servidor loopback, origem e sessão; testar acesso indevido.
- [ ] **F010-T07** — Adicionar comandos de escrita apenas por guardas existentes.
- [ ] **F010-T08** — Testar acessibilidade, estados vazios, erros e integração CLI/dashboard.

### F011 — Adaptadores e orquestração

**Dependências:** F006,F007,F009. **Aceitação:** Handoff funciona com adaptadores verificados; execução paralela isolada e cancelável quando suportada.

- [ ] **F011-T01** — Criar capability matrix e testes de contrato de adapters.
- [ ] **F011-T02** — Implementar adaptadores Claude Code e Cursor/Gemini conforme documentação verificada.
- [ ] **F011-T03** — Definir Run, orçamento, cancelamento e políticas de execução.
- [ ] **F011-T04** — Implementar planejador DAG de runs e detecção de sobreposição.
- [ ] **F011-T05** — Implementar isolamento por worktree e revisão de merge.
- [ ] **F011-T06** — Implementar execução experimental por API suportada, nunca por bypass de login.
- [ ] **F011-T07** — Testar conflitos, timeout, retry, budget e cancelamento.
- [ ] **F011-T08** — Medir resultados comparativos e publicar limites da funcionalidade.

### F012 — Estabilização e distribuição

**Dependências:** F001–F011. **Aceitação:** Instalação, upgrade, migração e fluxo completo passam nos pilotos e matriz de CI.

- [ ] **F012-T01** — Definir política SemVer, suporte, migrações e depreciação.
- [ ] **F012-T02** — Implementar migrate com preview, backup e rollback testado.
- [ ] **F012-T03** — Revisar threat model, dependências, licenças e SBOM.
- [ ] **F012-T04** — Concluir documentação de instalação, atualização, recuperação e exemplos.
- [ ] **F012-T05** — Executar piloto greenfield, legado e monorepo Saldo em Dia em ambiente autorizado.
- [ ] **F012-T06** — Executar matriz E2E, desempenho e testes de regressão completos.
- [ ] **F012-T07** — Verificar namespace npm, marca e licença; configurar publicação com aprovação.
- [ ] **F012-T08** — Gerar release candidate, checksums, changelog e checklist de publicação.
- [ ] **F012-T09** — Publicar somente após autorização explícita; criar issue template e política de vulnerabilidades.

**Total inicial:** 98 tarefas distribuídas em 12 features. O refinamento pode subdividir tarefas sem perder rastreabilidade.

## 11. Estratégia de testes e definição de pronto

| Nível | Casos obrigatórios |
|---|---|
| Unitário | Schemas, políticas, hashes canônicos, estados, DAG, seleção de contexto e parsers. |
| Integração | Filesystem real temporário, Git local, locks, recovery, runner de checks, manifestos. |
| Contrato | Cada adapter, TaskProvider e ferramentas MCP; versões incompatíveis e campos inválidos. |
| E2E CLI | init → create → spec → plan → tasks → analyze → approve → start → quality → finish → validate; falhas e retomada. |
| Segurança | Traversal, symlink/junction, injeção de shell, prompt injection, redaction, aprovação obsoleta, dependência maliciosa simulada. |
| Evals de agentes | Seleção de skill, fidelidade à spec, respeito a escopo, evidência, contexto mínimo, comparação de respostas. |
| Instalação | Tarball em ambiente limpo nos três SOs, upgrade repetido, conflito de arquivo, rollback. |
| Desempenho | Fixture de 100 features/1.000 tasks; registrar baseline, hardware e p95. |

Definition of Done por feature: spec revisada; AC com rastreabilidade; implementação no escopo; lint/typecheck/testes aplicáveis aprovados; verificações de segurança; evidências vinculadas à revisão; docs/CHANGELOG atualizados; nenhum gate obrigatório pendente; aprovação exigida registrada. Se um teste não puder ser executado, marcar pendente e justificar, nunca inventar saída. Cada etapa deve ter demonstração reproduzível.

## 12. Critérios de aceite ponta a ponta (produto)

- AC-P01: novo projeto é inicializado com comando único e nenhum arquivo de fonte é modificado.
- AC-P02: reexecutar init e update preserva alteração humana; dry-run não escreve.
- AC-P03: Codex detecta skills instaladas no escopo escolhido em ambiente validado; adapter manual funciona sem IA instalada.
- AC-P04: spec com IDs duplicados ou AC faltante falha; DAG cíclico não gera tarefa elegível.
- AC-P05: editar requisito aprovado invalida aprovação; tarefa não inicia sem dependências.
- AC-P06: tarefa não finaliza sem evidência obrigatória válida; mudança posterior invalida evidência relevante.
- AC-P07: interrupção entre operações de escrita é recuperável; resume não descarta trabalho existente.
- AC-P08: arquivos excluídos e paths fora da raiz não entram no bundle; regras obrigatórias não são truncadas.
- AC-P09: MCP e dashboard, quando disponíveis, respeitam guardas canônicas e retornam erros verificáveis.
- AC-P10: instalação limpa, migração, pacote e documentação são reproduzíveis nos três SOs.

## 13. Pilotos e avaliação

1. **Greenfield pequeno:** fixture de API ou CLI com uma feature, perfil Lite. Verificar experiência mínima, ausência de boilerplate excessivo e validação.
2. **Saldo em Dia:** monorepo pessoal com NestJS/Fastify, Next.js e stack escolhida pelo projeto. Usar cópia/branch autorizada; importar documentação existente, selecionar uma feature de contas mensais, criar rastreabilidade e verificar retomada. Não impor banco ou alterar projeto sem autorização.
3. **Legado:** fixture representativa de Node/Express ou Vue; `init` deve preservar código, Git e configuração preexistente. Executar bugfix com teste regressivo.

Coletar tempo de setup, conclusão de tarefas, taxa de aprovação, falhas de gates, retrabalho, qualidade das especificações, contexto estimado/medido e incidentes. Critério de MVP: completar ciclo em pelo menos dois pilotos, sem perda de arquivos, sem segredo observado em logs/contexto de testes e com gates verificáveis. Se Codex Desktop não estiver disponível no CI, validar manualmente e registrar versão, procedimento e resultado; não declarar compatibilidade não testada.

## 14. Riscos e decisões abertas

| Risco | Mitigação |
|---|---|
| Escopo grande demais | MVP até F007; não iniciar dashboard e multiagente antes dos gates. |
| Mudança de caminhos/formatos do Codex | Adaptador isolado, capability detection e testes com versões suportadas. |
| Duplicação com Spec Kit/Project Tasks | Importação e ponte opcionais; fontes canônicas explícitas. |
| Tokens e custo crescentes | Contexto progressivo, limites, evals comparativos; sem API própria no MVP. |
| Agente ignora regras | Verificação determinística, permissões do host e gates CI; declarar limites. |
| Corrupção de arquivos e conflito Git | Hashes, locks, journal, backups e testes de falha. |
| Supply chain de skills | Catálogo revisado, versão/hash, revisão de scripts, não executar automaticamente. |
| Portabilidade | Matriz CI, paths seguros, testes Windows reais e pacote instalado. |
| Concorrência multiagente | Worktrees, escopo, DAG, revisão e merge autorizado. |
| Nome/registro e licença | Pesquisa de disponibilidade e revisão de licenças antes de release. |

Decisões que precisam de validação no bootstrap: nome final, organização npm, licença, runtime suportado, versões exatas de dependências, estratégia de distribuição e capacidades reais dos adaptadores. São decisões propostas, não escolhas já aprovadas pelo usuário. Métricas e compatibilidade precisam de testes. Nenhum código do framework foi implementado neste documento.

## 15. Como iniciar o desenvolvimento

Criar o repositório `forja-ai` e copiar este plano para `docs/development/forja-ai-plano-diretor.md`. Copiar também o prompt inicial fornecido junto do plano. No terminal, se desejar inicializar Git em pasta nova:

```powershell
mkdir forja-ai
cd forja-ai
git init -b main
```

Abrir a pasta no Codex e executar o prompt inicial. O agente deve inspecionar o ambiente antes de criar arquivos, estabelecer a constituição e detalhar somente F001, implementar incrementalmente, rodar testes e parar no gate de aceitação. Não tentar gerar todos os engines em uma execução. Na F002, testar a instalação de skills no próprio repositório; a partir de F003 usar o framework em seu próprio desenvolvimento sempre que houver capacidade real.

### Regra de retomada

Manter `docs/development/progress.md` com feature, tarefa, status, dependências, arquivos modificados, comandos/testes executados, resultados e próxima ação. Até F006, este é o checkpoint manual. Depois, migrar para o mecanismo oficial. Nunca substituir o histórico do Git nem descartar mudanças locais. Ao trocar de sessão, carregar constituição, plano diretor apenas nas seções pertinentes, spec/plan/tasks da feature e checkpoint, não todo o repositório.

## 16. Referências técnicas e metodológicas

Referências consultadas em 10/12/2026; conferir versões no momento de implementar. A arquitetura e o backlog deste documento são originais como proposta, não reprodução de um framework existente.

- GitHub Spec Kit — SDD e consistência entre artefatos: https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md
- Agent Skills — formato aberto: https://agentskills.io/specification
- AGENTS.md — convenção de instruções: https://agents.md/
- OpenAI — skills e estrutura: https://developers.openai.com/plugins/concepts/skills
- OpenAI — caminhos de instalação de skills por agente: https://developers.openai.com/api/reference/cli
- OpenAI — avaliação sistemática de skills: https://developers.openai.com/blog/eval-skills
- OpenAI — planos persistentes para trabalhos de várias horas: https://developers.openai.com/cookbook/articles/codex_exec_plans
- MCP — especificação e SDK: https://modelcontextprotocol.io/ e https://ts.sdk.modelcontextprotocol.io/v2/
- TypeScript: https://www.typescriptlang.org/
- pnpm Workspaces: https://pnpm.io/workspaces
- Turborepo: https://turborepo.dev/

## 17. Conclusão

A primeira meta não é um dashboard sofisticado: é uma CLI confiável capaz de inicializar projetos, validar especificações, instalar skills, organizar tarefas e provar que uma feature foi entregue. O Forja AI deve se tornar uma ferramenta de engenharia com controles verificáveis, e não apenas uma coleção de prompts. O MVP será local, assistido pelo Codex e evoluirá para integrações e multiagentes quando a fundação estiver consolidada.
