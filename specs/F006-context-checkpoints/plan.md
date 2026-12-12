# F006 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F004,F005.

## Abordagem

Retomada detecta drift; nenhum arquivo excluído é lido no teste; contexto possui orçamento e fontes.

Referências específicas em `docs/`: architecture/engines.md, security/threat-model.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Definir ContextBundle, Checkpoint e política de seleção. | Contratos registram fontes, digest, orçamento e estado de checkpoint. |
| T002 | Implementar descoberta de referências e AGENTS.md aplicáveis. | Referências aplicáveis são descobertas sem carregar docs alheios. |
| T003 | Implementar filtro de path, segredo, tamanho e symlink antes de leitura. | Exclusões verificadas antes da leitura; escape rejeitado. |
| T004 | Implementar seleção ordenada e estimativa de tokens rotulada. | Seleção repetível; regra obrigatória acima do orçamento bloqueia; estimativa rotulada. |
| T005 | Gerar handoff com hashes, exclusões e orçamento. | Handoff indica hashes, exclusões e limite; sem segredos em fixtures. |
| T006 | Implementar checkpoint save e resume com HEAD/diff digest. | Resume detecta mudanças de HEAD/diff e não descarta trabalho. |
| T007 | Testar orçamento insuficiente, alterações externas e conteúdo com prompt injection. | Testes de injeção, orçamento e alterações externas reproduzíveis. |
| T008 | Criar benchmark comparativo de contexto e taxa de sucesso. | Benchmark informa baseline, método e resultados observados, sem percentual inventado. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
