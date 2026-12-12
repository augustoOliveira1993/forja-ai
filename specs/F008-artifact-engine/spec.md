# F008 — Artifact Engine

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.6.0

## Objetivo

Artefatos registrados e atualizados sem sobrescrita silenciosa; índice reconstruível.

Dependências: F003,F007.

## Requisitos

- **REQ-001** — Definir schema, tipos e manifesto de artefatos.
- **REQ-002** — Criar templates Mermaid, HTML e relatórios.
- **REQ-003** — Implementar register/list e validação de caminho/hash.
- **REQ-004** — Implementar atualização segura e geração de índice.
- **REQ-005** — Criar skill artifact e integrar gerador existente mediante revisão.
- **REQ-006** — Documentar visualização isolada e testar HTML ativo/links externos.
- **REQ-007** — Avaliar renderer PDF opcional e manter escopo explícito.

## Critérios de aceitação

- **AC-001** (REQ-001) — Manifesto valida tipo, hash, caminho e referência à feature.
- **AC-002** (REQ-002) — Templates Mermaid/HTML/relatório têm exemplo sem rede/segredo.
- **AC-003** (REQ-003) — Register/list rejeitam escape e hash inválido.
- **AC-004** (REQ-004) — Atualização preserva alteração humana; índice reconstruível.
- **AC-005** (REQ-005) — Skill respeita escopo; integração existente só após revisão.
- **AC-006** (REQ-006) — Documentação e teste demonstram isolamento de conteúdo ativo.
- **AC-007** (REQ-007) — ADR define renderer ou adia PDF com motivo e sem dependência obrigatória.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
