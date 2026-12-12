# F010 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F007,F008,F009.

## Abordagem

Kanban, rastreabilidade e relatórios refletem os arquivos canônicos; acesso externo bloqueado por padrão.

Referências específicas em `docs/`: architecture/engines.md, security/threat-model.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Criar app Next.js e estrutura feature-based. | Build do dashboard local funciona com rotas e features separadas. |
| T002 | Definir casos de uso read-only e contrato de projeções. | Projeções usam casos de uso sem reimplementar políticas. |
| T003 | Criar visão geral, seleção de projetos e Kanban. | Kanban reflete tarefas canônicas e tem estados vazios/erros. |
| T004 | Criar detalhe de feature, DAG e matriz de rastreabilidade. | DAG e rastreabilidade correspondem às referências canônicas. |
| T005 | Criar visualização de evidências e índice de artefatos. | Evidências e artefatos renderizados sem segredos e sem executar HTML ativo. |
| T006 | Proteger servidor loopback, origem e sessão; testar acesso indevido. | Loopback e controles de origem/sessão testados contra acesso externo. |
| T007 | Adicionar comandos de escrita apenas por guardas existentes. | Escrita passa pelas guardas existentes, conflito é exibido. |
| T008 | Testar acessibilidade, estados vazios, erros e integração CLI/dashboard. | Testes de acessibilidade básica e consistência CLI/dashboard passam. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
