# F007 — Quality e validação

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.5.0

## Objetivo

Feature não finaliza com gate falho/ausente/obsoleto; piloto SDD completo funciona.

Dependências: F003,F004,F006.

## Requisitos

- **REQ-001** — Definir checks autorizados e schema de evidência.
- **REQ-002** — Implementar runner com args, timeout, cancelamento e ambiente mínimo.
- **REQ-003** — Implementar redação e limites de logs/saída.
- **REQ-004** — Vincular evidências a revisões e diff; detectar obsolescência.
- **REQ-005** — Implementar quality run e task finish com guardas obrigatórias.
- **REQ-006** — Implementar validate, relatório de aceitação e rastreabilidade.
- **REQ-007** — Criar skills test, review, security e validate.
- **REQ-008** — Executar testes negativos de execução, segredos e aprovação.
- **REQ-009** — Executar piloto completo em projeto descartável e publicar relatório MVP.

## Critérios de aceitação

- **AC-001** (REQ-001) — Check contém executável/args/timeout/escopo; evidência valida schema.
- **AC-002** (REQ-002) — Runner usa argumentos seguros, timeout e cancelamento; recusa operação não autorizada.
- **AC-003** (REQ-003) — Segredos fictícios são redigidos e saída limitada.
- **AC-004** (REQ-004) — Evidência obsoleta detectada após mudança relevante.
- **AC-005** (REQ-005) — Finish falha sem evidência obrigatória atual; sucesso somente após gate.
- **AC-006** (REQ-006) — Relatório liga AC à evidência; pendência e falha distinguíveis.
- **AC-007** (REQ-007) — Skills documentam verificações e não fabricam resultados.
- **AC-008** (REQ-008) — Testes negativos de execução, segredo, aprovação e timeout passam.
- **AC-009** (REQ-009) — Piloto descartável demonstra ciclo completo e relatório real de MVP.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
