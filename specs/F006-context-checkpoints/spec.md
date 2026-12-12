# F006 — Context e checkpoints

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.4.0

## Objetivo

Retomada detecta drift; nenhum arquivo excluído é lido no teste; contexto possui orçamento e fontes.

Dependências: F004,F005.

## Requisitos

- **REQ-001** — Definir ContextBundle, Checkpoint e política de seleção.
- **REQ-002** — Implementar descoberta de referências e AGENTS.md aplicáveis.
- **REQ-003** — Implementar filtro de path, segredo, tamanho e symlink antes de leitura.
- **REQ-004** — Implementar seleção ordenada e estimativa de tokens rotulada.
- **REQ-005** — Gerar handoff com hashes, exclusões e orçamento.
- **REQ-006** — Implementar checkpoint save e resume com HEAD/diff digest.
- **REQ-007** — Testar orçamento insuficiente, alterações externas e conteúdo com prompt injection.
- **REQ-008** — Criar benchmark comparativo de contexto e taxa de sucesso.

## Critérios de aceitação

- **AC-001** (REQ-001) — Contratos registram fontes, digest, orçamento e estado de checkpoint.
- **AC-002** (REQ-002) — Referências aplicáveis são descobertas sem carregar docs alheios.
- **AC-003** (REQ-003) — Exclusões verificadas antes da leitura; escape rejeitado.
- **AC-004** (REQ-004) — Seleção repetível; regra obrigatória acima do orçamento bloqueia; estimativa rotulada.
- **AC-005** (REQ-005) — Handoff indica hashes, exclusões e limite; sem segredos em fixtures.
- **AC-006** (REQ-006) — Resume detecta mudanças de HEAD/diff e não descarta trabalho.
- **AC-007** (REQ-007) — Testes de injeção, orçamento e alterações externas reproduzíveis.
- **AC-008** (REQ-008) — Benchmark informa baseline, método e resultados observados, sem percentual inventado.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
