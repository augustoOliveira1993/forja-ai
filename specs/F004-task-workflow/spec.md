# F004 — Task e Workflow Engine

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.2.0

## Objetivo

DAG válido, próxima tarefa determinística e aprovação invalidada por mudança de conteúdo.

Dependências: F003.

## Requisitos

- **REQ-001** — Definir schemas de tasks, workflow, approval e eventos.
- **REQ-002** — Implementar DAG, detecção de ciclos e dependências cruzadas.
- **REQ-003** — Implementar estados e guardas com testes de todas as transições.
- **REQ-004** — Criar profiles Lite/Standard/Enterprise e guardas de risco mínimo.
- **REQ-005** — Implementar análise integrada e digest de definição imutável.
- **REQ-006** — Implementar approve, workflow next, task next/start/block e status.
- **REQ-007** — Gerar tasks.md e report de dependências.
- **REQ-008** — Testar concorrência, revisão obsoleta, recovery e edição de projeção.

## Critérios de aceitação

- **AC-001** (REQ-001) — Schemas rejeitam estado, revisão ou guard inválido.
- **AC-002** (REQ-002) — DAG rejeita ciclos e referências desconhecidas; ordenação determinística.
- **AC-003** (REQ-003) — Testes cobrem transições legais e ilegais.
- **AC-004** (REQ-004) — Perfis não reduzem controles mínimos de alto risco.
- **AC-005** (REQ-005) — Digest estável para status mutável; mudança de definição invalida aprovação.
- **AC-006** (REQ-006) — CLI respeita dependências, revisão e autorização; bloqueio exige motivo.
- **AC-007** (REQ-007) — Projeção tasks.md reconstruível; alteração manual não muda fonte canônica.
- **AC-008** (REQ-008) — Concorrência, recuperação, conflito de revisão e projeção alterada testados.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
