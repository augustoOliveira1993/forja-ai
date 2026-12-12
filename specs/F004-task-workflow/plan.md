# F004 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F003.

## Abordagem

DAG válido, próxima tarefa determinística e aprovação invalidada por mudança de conteúdo.

Referências específicas em `docs/`: architecture/contracts.md, methodology/sdd.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Definir schemas de tasks, workflow, approval e eventos. | Schemas rejeitam estado, revisão ou guard inválido. |
| T002 | Implementar DAG, detecção de ciclos e dependências cruzadas. | DAG rejeita ciclos e referências desconhecidas; ordenação determinística. |
| T003 | Implementar estados e guardas com testes de todas as transições. | Testes cobrem transições legais e ilegais. |
| T004 | Criar profiles Lite/Standard/Enterprise e guardas de risco mínimo. | Perfis não reduzem controles mínimos de alto risco. |
| T005 | Implementar análise integrada e digest de definição imutável. | Digest estável para status mutável; mudança de definição invalida aprovação. |
| T006 | Implementar approve, workflow next, task next/start/block e status. | CLI respeita dependências, revisão e autorização; bloqueio exige motivo. |
| T007 | Gerar tasks.md e report de dependências. | Projeção tasks.md reconstruível; alteração manual não muda fonte canônica. |
| T008 | Testar concorrência, revisão obsoleta, recovery e edição de projeção. | Concorrência, recuperação, conflito de revisão e projeção alterada testados. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
