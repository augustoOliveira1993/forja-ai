# F012 — Estabilização e distribuição

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 1.0.0

## Objetivo

Instalação, upgrade, migração e fluxo completo passam nos pilotos e matriz de CI.

Dependências: F001–F011.

## Requisitos

- **REQ-001** — Definir política SemVer, suporte, migrações e depreciação.
- **REQ-002** — Implementar migrate com preview, backup e rollback testado.
- **REQ-003** — Revisar threat model, dependências, licenças e SBOM.
- **REQ-004** — Concluir documentação de instalação, atualização, recuperação e exemplos.
- **REQ-005** — Executar piloto greenfield, legado e monorepo Saldo em Dia em ambiente autorizado.
- **REQ-006** — Executar matriz E2E, desempenho e testes de regressão completos.
- **REQ-007** — Verificar namespace npm, marca e licença; configurar publicação com aprovação.
- **REQ-008** — Gerar release candidate, checksums, changelog e checklist de publicação.
- **REQ-009** — Publicar somente após autorização explícita; criar issue template e política de vulnerabilidades.

## Critérios de aceitação

- **AC-001** (REQ-001) — Política SemVer e migração explicita compatibilidade e depreciação.
- **AC-002** (REQ-002) — Preview não escreve; backup/rollback e versão futura testados.
- **AC-003** (REQ-003) — Threat model atualizado; SBOM e licenças revisados com pendências.
- **AC-004** (REQ-004) — Instalação, upgrade e recovery reproduzíveis por documentação.
- **AC-005** (REQ-005) — Pilotos autorizados têm evidências; piloto indisponível permanece pendente.
- **AC-006** (REQ-006) — Matriz, E2E e p95 registrados com ambiente e resultados.
- **AC-007** (REQ-007) — Nome/licença/namespace verificados; publicação exige aprovação separada.
- **AC-008** (REQ-008) — RC e checksums gerados localmente, changelog e checklist completos.
- **AC-009** (REQ-009) — Publicação apenas se autorizada; se não, tarefa bloqueada, sem alegar release.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
