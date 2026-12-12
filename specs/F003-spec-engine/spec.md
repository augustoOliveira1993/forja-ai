# F003 — Spec Engine

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.2.0

## Objetivo

Feature criada com ID estável; análise detecta referências inválidas e ausência de cobertura.

Dependências: F002.

## Requisitos

- **REQ-001** — Definir schemas de feature, requisito e aceitação.
- **REQ-002** — Criar templates de spec, plan, ADR e validação.
- **REQ-003** — Implementar reserva de ID sob lock e slug seguro.
- **REQ-004** — Implementar parser estrutural Markdown com IDs explícitos.
- **REQ-005** — Implementar feature create/list e spec validate.
- **REQ-006** — Gerar matriz de rastreabilidade e índice derivados.
- **REQ-007** — Implementar análise determinística com severidade e localização do achado.
- **REQ-008** — Testar duplicidade, arquivos faltantes, cobertura e parsing de Markdown adversarial.

## Critérios de aceitação

- **AC-001** (REQ-001) — Schemas rejeitam IDs e tipos inválidos.
- **AC-002** (REQ-002) — Templates carregam campos obrigatórios e referências explícitas.
- **AC-003** (REQ-003) — IDs únicos sob concorrência; slug não permite traversal.
- **AC-004** (REQ-004) — Parser distingue cabeçalhos reais de exemplos em fences e detecta duplicatas.
- **AC-005** (REQ-005) — CLI cria/lista features; spec inválida retorna erro estável.
- **AC-006** (REQ-006) — Matriz reconstruível liga requisito, AC e tarefa; lacunas ficam visíveis.
- **AC-007** (REQ-007) — Achados determinísticos têm severidade, código e localização.
- **AC-008** (REQ-008) — Fixtures adversariais, cobertura e arquivos faltantes exercitam falhas.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
