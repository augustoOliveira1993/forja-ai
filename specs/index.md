# Features — índice do backlog

F001 está ativa; revisão 2 aprovada, T001–T007 concluídas e T008 em andamento. As demais features permanecem propostas. 90 tarefas pendentes.

| Feature                                                               | Versão | Tarefas | Status              | Dependências   |
| --------------------------------------------------------------------- | ------ | ------: | ------------------- | -------------- |
| [F001 — Fundação e CLI](F001-foundation/spec.md)                      | 0.1.0  |       8 | Em andamento — T008 | —              |
| [F002 — Inicialização e adaptador Codex](F002-initialization/spec.md) | 0.1.0  |       9 | Planejada           | F001           |
| [F003 — Spec Engine](F003-spec-engine/spec.md)                        | 0.2.0  |       8 | Planejada           | F002           |
| [F004 — Task e Workflow Engine](F004-task-workflow/spec.md)           | 0.2.0  |       8 | Planejada           | F003           |
| [F005 — Skills, papéis e presets](F005-skills-presets/spec.md)        | 0.3.0  |       8 | Planejada           | F004           |
| [F006 — Context e checkpoints](F006-context-checkpoints/spec.md)      | 0.4.0  |       8 | Planejada           | F004,F005      |
| [F007 — Quality e validação](F007-quality-validation/spec.md)         | 0.5.0  |       9 | Planejada           | F003,F004,F006 |
| [F008 — Artifact Engine](F008-artifact-engine/spec.md)                | 0.6.0  |       7 | Planejada           | F003,F007      |
| [F009 — MCP e integração de tarefas](F009-mcp-integration/spec.md)    | 0.7.0  |       8 | Planejada           | F004,F007      |
| [F010 — Dashboard local](F010-dashboard/spec.md)                      | 0.8.0  |       8 | Planejada           | F007,F008,F009 |
| [F011 — Adaptadores e orquestração](F011-multiagents/spec.md)         | 0.9.0  |       8 | Planejada           | F006,F007,F009 |
| [F012 — Estabilização e distribuição](F012-distribution/spec.md)      | 1.0.0  |       9 | Planejada           | F001–F011      |

Cada pasta inclui spec, plan, tasks.yaml, projeção tasks.md e validation.md. Refinar a feature ativa antes de implementar.
