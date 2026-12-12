# F005 — Skills, papéis e presets

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.3.0

## Objetivo

Catálogo validado; skills funcionam sem comandos inexistentes; presets não modificam fontes.

Dependências: F004.

## Requisitos

- **REQ-001** — Criar catálogo versionado e manifesto de integridade.
- **REQ-002** — Definir papéis, permissões e procedimento de handoff.
- **REQ-003** — Criar skills discovery, constitution, specify, clarify, plan, tasks e analyze.
- **REQ-004** — Criar skills de implementação assistida com estado de revisão, sem declarar done antes de F007.
- **REQ-005** — Implementar skill list/validate e resolução de referências.
- **REQ-006** — Criar presets NestJS/Fastify, Next.js/Tailwind, monorepo e Python.
- **REQ-007** — Implementar preset apply com preview e resolução explícita de conflitos.
- **REQ-008** — Criar evals de acionamento, qualidade das saídas e uso indevido das skills.

## Critérios de aceitação

- **AC-001** (REQ-001) — Manifesto verifica versão/hash e caminhos; catálogo inválido recusado.
- **AC-002** (REQ-002) — Papéis não concedem permissões; handoff identifica escopo e evidência.
- **AC-003** (REQ-003) — Skills passam formato e funcionam sem invocar comando ausente.
- **AC-004** (REQ-004) — Implementação assistida não declara tarefa concluída antes de gate disponível.
- **AC-005** (REQ-005) — Validador rejeita nome inválido e referência fora do catálogo.
- **AC-006** (REQ-006) — Presets são recomendações versionadas, independentes de código consumidor.
- **AC-007** (REQ-007) — Preview não escreve; conflito exige resolução; fontes intactas.
- **AC-008** (REQ-008) — Evals registram cenários positivos e negativos sem confundir score com garantia.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
