# F011 — Adaptadores e orquestração

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.9.0

## Objetivo

Handoff funciona com adaptadores verificados; execução paralela isolada e cancelável quando suportada.

Dependências: F006,F007,F009.

## Requisitos

- **REQ-001** — Criar capability matrix e testes de contrato de adapters.
- **REQ-002** — Implementar adaptadores Claude Code e Cursor/Gemini conforme documentação verificada.
- **REQ-003** — Definir Run, orçamento, cancelamento e políticas de execução.
- **REQ-004** — Implementar planejador DAG de runs e detecção de sobreposição.
- **REQ-005** — Implementar isolamento por worktree e revisão de merge.
- **REQ-006** — Implementar execução experimental por API suportada, nunca por bypass de login.
- **REQ-007** — Testar conflitos, timeout, retry, budget e cancelamento.
- **REQ-008** — Medir resultados comparativos e publicar limites da funcionalidade.

## Critérios de aceitação

- **AC-001** (REQ-001) — Matriz de capacidades testada; capacidades desconhecidas não presumidas.
- **AC-002** (REQ-002) — Adaptadores verificados via docs e testes; fallback manual disponível.
- **AC-003** (REQ-003) — Run valida escopo, orçamento, timeout e cancelamento.
- **AC-004** (REQ-004) — Planejador respeita DAG e serializa paths sobrepostos.
- **AC-005** (REQ-005) — Worktrees isoladas; merge requer revisão, sem perda de alterações.
- **AC-006** (REQ-006) — API opcional autorizada; nenhum bypass de sandbox/login.
- **AC-007** (REQ-007) — Testes de timeout, retry limitado, cancelamento e conflito passam.
- **AC-008** (REQ-008) — Relatório compara cenários e limitações com medições reais.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
