# F009 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F004,F007.

## Abordagem

Servidor stdio passa testes de contrato; escrita sem autorização é recusada.

Referências específicas em `docs/`: architecture/engines.md, security/threat-model.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Verificar versão e compatibilidade do SDK MCP, registrar ADR. | ADR registra SDK e versão verificada. |
| T002 | Criar servidor local stdio com composição dos casos de uso. | Servidor stdio responde handshake sem poluir stdout com logs. |
| T003 | Expor ferramentas de leitura com schemas e testes. | Ferramentas de leitura validam inputs e reutilizam casos de uso. |
| T004 | Implementar ferramenta de transição opcional com revisão e autorização. | Escrita sem autorização/revisão é recusada e auditada. |
| T005 | Documentar configuração em Codex e testar sessão real quando disponível. | Configuração documentada; sessão real verificada ou pendente. |
| T006 | Descobrir contrato do Project Tasks MCP sem presumir endpoints. | Contrato real do Project Tasks é documentado ou integração bloqueada. |
| T007 | Implementar bridge opcional idempotente, projeção e relatório de conflitos. | Bridge idempotente com conflitos explícitos e fonte local canônica. |
| T008 | Testar erros de integração, dados não confiáveis e desconexão. | Testes de desconexão, payload inválido e injeção reproduzíveis. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
