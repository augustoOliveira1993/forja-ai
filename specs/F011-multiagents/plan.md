# F011 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F006,F007,F009.

## Abordagem

Handoff funciona com adaptadores verificados; execução paralela isolada e cancelável quando suportada.

Referências específicas em `docs/`: architecture/engines.md, security/threat-model.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Criar capability matrix e testes de contrato de adapters. | Matriz de capacidades testada; capacidades desconhecidas não presumidas. |
| T002 | Implementar adaptadores Claude Code e Cursor/Gemini conforme documentação verificada. | Adaptadores verificados via docs e testes; fallback manual disponível. |
| T003 | Definir Run, orçamento, cancelamento e políticas de execução. | Run valida escopo, orçamento, timeout e cancelamento. |
| T004 | Implementar planejador DAG de runs e detecção de sobreposição. | Planejador respeita DAG e serializa paths sobrepostos. |
| T005 | Implementar isolamento por worktree e revisão de merge. | Worktrees isoladas; merge requer revisão, sem perda de alterações. |
| T006 | Implementar execução experimental por API suportada, nunca por bypass de login. | API opcional autorizada; nenhum bypass de sandbox/login. |
| T007 | Testar conflitos, timeout, retry, budget e cancelamento. | Testes de timeout, retry limitado, cancelamento e conflito passam. |
| T008 | Medir resultados comparativos e publicar limites da funcionalidade. | Relatório compara cenários e limitações com medições reais. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
