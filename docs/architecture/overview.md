# Arquitetura técnica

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
