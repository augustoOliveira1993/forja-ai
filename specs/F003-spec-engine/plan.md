# F003 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F002.

## Abordagem

Feature criada com ID estável; análise detecta referências inválidas e ausência de cobertura.

Referências específicas em `docs/`: architecture/contracts.md, methodology/sdd.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Definir schemas de feature, requisito e aceitação. | Schemas rejeitam IDs e tipos inválidos. |
| T002 | Criar templates de spec, plan, ADR e validação. | Templates carregam campos obrigatórios e referências explícitas. |
| T003 | Implementar reserva de ID sob lock e slug seguro. | IDs únicos sob concorrência; slug não permite traversal. |
| T004 | Implementar parser estrutural Markdown com IDs explícitos. | Parser distingue cabeçalhos reais de exemplos em fences e detecta duplicatas. |
| T005 | Implementar feature create/list e spec validate. | CLI cria/lista features; spec inválida retorna erro estável. |
| T006 | Gerar matriz de rastreabilidade e índice derivados. | Matriz reconstruível liga requisito, AC e tarefa; lacunas ficam visíveis. |
| T007 | Implementar análise determinística com severidade e localização do achado. | Achados determinísticos têm severidade, código e localização. |
| T008 | Testar duplicidade, arquivos faltantes, cobertura e parsing de Markdown adversarial. | Fixtures adversariais, cobertura e arquivos faltantes exercitam falhas. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
