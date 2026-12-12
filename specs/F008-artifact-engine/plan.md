# F008 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F003,F007.

## Abordagem

Artefatos registrados e atualizados sem sobrescrita silenciosa; índice reconstruível.

Referências específicas em `docs/`: architecture/engines.md, security/threat-model.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Definir schema, tipos e manifesto de artefatos. | Manifesto valida tipo, hash, caminho e referência à feature. |
| T002 | Criar templates Mermaid, HTML e relatórios. | Templates Mermaid/HTML/relatório têm exemplo sem rede/segredo. |
| T003 | Implementar register/list e validação de caminho/hash. | Register/list rejeitam escape e hash inválido. |
| T004 | Implementar atualização segura e geração de índice. | Atualização preserva alteração humana; índice reconstruível. |
| T005 | Criar skill artifact e integrar gerador existente mediante revisão. | Skill respeita escopo; integração existente só após revisão. |
| T006 | Documentar visualização isolada e testar HTML ativo/links externos. | Documentação e teste demonstram isolamento de conteúdo ativo. |
| T007 | Avaliar renderer PDF opcional e manter escopo explícito. | ADR define renderer ou adia PDF com motivo e sem dependência obrigatória. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
