# F009 — MCP e integração de tarefas

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.7.0

## Objetivo

Servidor stdio passa testes de contrato; escrita sem autorização é recusada.

Dependências: F004,F007.

## Requisitos

- **REQ-001** — Verificar versão e compatibilidade do SDK MCP, registrar ADR.
- **REQ-002** — Criar servidor local stdio com composição dos casos de uso.
- **REQ-003** — Expor ferramentas de leitura com schemas e testes.
- **REQ-004** — Implementar ferramenta de transição opcional com revisão e autorização.
- **REQ-005** — Documentar configuração em Codex e testar sessão real quando disponível.
- **REQ-006** — Descobrir contrato do Project Tasks MCP sem presumir endpoints.
- **REQ-007** — Implementar bridge opcional idempotente, projeção e relatório de conflitos.
- **REQ-008** — Testar erros de integração, dados não confiáveis e desconexão.

## Critérios de aceitação

- **AC-001** (REQ-001) — ADR registra SDK e versão verificada.
- **AC-002** (REQ-002) — Servidor stdio responde handshake sem poluir stdout com logs.
- **AC-003** (REQ-003) — Ferramentas de leitura validam inputs e reutilizam casos de uso.
- **AC-004** (REQ-004) — Escrita sem autorização/revisão é recusada e auditada.
- **AC-005** (REQ-005) — Configuração documentada; sessão real verificada ou pendente.
- **AC-006** (REQ-006) — Contrato real do Project Tasks é documentado ou integração bloqueada.
- **AC-007** (REQ-007) — Bridge idempotente com conflitos explícitos e fonte local canônica.
- **AC-008** (REQ-008) — Testes de desconexão, payload inválido e injeção reproduzíveis.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
