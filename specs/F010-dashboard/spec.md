# F010 — Dashboard local

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.8.0

## Objetivo

Kanban, rastreabilidade e relatórios refletem os arquivos canônicos; acesso externo bloqueado por padrão.

Dependências: F007,F008,F009.

## Requisitos

- **REQ-001** — Criar app Next.js e estrutura feature-based.
- **REQ-002** — Definir casos de uso read-only e contrato de projeções.
- **REQ-003** — Criar visão geral, seleção de projetos e Kanban.
- **REQ-004** — Criar detalhe de feature, DAG e matriz de rastreabilidade.
- **REQ-005** — Criar visualização de evidências e índice de artefatos.
- **REQ-006** — Proteger servidor loopback, origem e sessão; testar acesso indevido.
- **REQ-007** — Adicionar comandos de escrita apenas por guardas existentes.
- **REQ-008** — Testar acessibilidade, estados vazios, erros e integração CLI/dashboard.

## Critérios de aceitação

- **AC-001** (REQ-001) — Build do dashboard local funciona com rotas e features separadas.
- **AC-002** (REQ-002) — Projeções usam casos de uso sem reimplementar políticas.
- **AC-003** (REQ-003) — Kanban reflete tarefas canônicas e tem estados vazios/erros.
- **AC-004** (REQ-004) — DAG e rastreabilidade correspondem às referências canônicas.
- **AC-005** (REQ-005) — Evidências e artefatos renderizados sem segredos e sem executar HTML ativo.
- **AC-006** (REQ-006) — Loopback e controles de origem/sessão testados contra acesso externo.
- **AC-007** (REQ-007) — Escrita passa pelas guardas existentes, conflito é exibido.
- **AC-008** (REQ-008) — Testes de acessibilidade básica e consistência CLI/dashboard passam.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
