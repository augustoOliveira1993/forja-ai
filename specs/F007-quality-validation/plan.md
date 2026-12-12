# F007 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F003,F004,F006.

## Abordagem

Feature não finaliza com gate falho/ausente/obsoleto; piloto SDD completo funciona.

Referências específicas em `docs/`: architecture/engines.md, quality/testing.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Definir checks autorizados e schema de evidência. | Check contém executável/args/timeout/escopo; evidência valida schema. |
| T002 | Implementar runner com args, timeout, cancelamento e ambiente mínimo. | Runner usa argumentos seguros, timeout e cancelamento; recusa operação não autorizada. |
| T003 | Implementar redação e limites de logs/saída. | Segredos fictícios são redigidos e saída limitada. |
| T004 | Vincular evidências a revisões e diff; detectar obsolescência. | Evidência obsoleta detectada após mudança relevante. |
| T005 | Implementar quality run e task finish com guardas obrigatórias. | Finish falha sem evidência obrigatória atual; sucesso somente após gate. |
| T006 | Implementar validate, relatório de aceitação e rastreabilidade. | Relatório liga AC à evidência; pendência e falha distinguíveis. |
| T007 | Criar skills test, review, security e validate. | Skills documentam verificações e não fabricam resultados. |
| T008 | Executar testes negativos de execução, segredos e aprovação. | Testes negativos de execução, segredo, aprovação e timeout passam. |
| T009 | Executar piloto completo em projeto descartável e publicar relatório MVP. | Piloto descartável demonstra ciclo completo e relatório real de MVP. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
