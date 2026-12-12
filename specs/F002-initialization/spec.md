# F002 — Inicialização e adaptador Codex

Status: proposta (não aprovada) · Revisão: 1 · Versão-alvo: 0.1.0

## Objetivo

Init em repositório vazio e existente preserva arquivos; Codex reconhece skill instalada ou limitação documentada.

Dependências: F001.

## Requisitos

- **REQ-001** — Criar templates da constituição, config e AGENTS.md.
- **REQ-002** — Implementar escrita atômica, lock e journal de recuperação.
- **REQ-003** — Implementar init com dry-run, relatório de conflitos e manifesto de hashes.
- **REQ-004** — Implementar merge seguro de bloco AGENTS.md e .gitignore.
- **REQ-005** — Criar adapter manual e Codex com descoberta de capacidades.
- **REQ-006** — Instalar skills iniciais por escopo e verificar formato SKILL.md.
- **REQ-007** — Implementar doctor e config validate.
- **REQ-008** — Implementar update com comparação de hashes e backup de arquivos gerenciados.
- **REQ-009** — Testar paths com espaços, Unicode, symlinks, junctions e falhas parciais.

## Critérios de aceitação

- **AC-001** (REQ-001) — Templates têm versão e não contêm placeholders críticos não resolvidos no init.
- **AC-002** (REQ-002) — Simular interrupção e concorrência; recuperar journal sem perda do original.
- **AC-003** (REQ-003) — Init repetido é idempotente; dry-run não escreve; conflito preserva original.
- **AC-004** (REQ-004) — Blocos gerenciados preservam conteúdo humano, não duplicam entradas.
- **AC-005** (REQ-005) — Manual funciona sem IA; capacidades Codex detectadas ou explicitamente desconhecidas.
- **AC-006** (REQ-006) — Instalação de skill em fixture preserva frontmatter e manifesto; verificar descoberta real quando disponível.
- **AC-007** (REQ-007) — Doctor não envia dados; config inválida gera diagnóstico e código apropriado.
- **AC-008** (REQ-008) — Update compara hash base, backup é recuperável; conflito não sobrescreve.
- **AC-009** (REQ-009) — Testes de Unicode/espaços/escape e escrita interrompida passam; SO não disponível registrado.

## Escopo e exclusões

Somente os requisitos desta feature. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão da feature detalhará casos de erro, entradas, saídas e exemplos sem modificar os IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Pendente. Registrar ator, escopo, revisão/digest e data conforme `docs/development/execution.md`.
