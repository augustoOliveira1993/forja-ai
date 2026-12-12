# F005 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F004.

## Abordagem

Catálogo validado; skills funcionam sem comandos inexistentes; presets não modificam fontes.

Referências específicas em `docs/`: usage/cli-contract.md, architecture/engines.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Criar catálogo versionado e manifesto de integridade. | Manifesto verifica versão/hash e caminhos; catálogo inválido recusado. |
| T002 | Definir papéis, permissões e procedimento de handoff. | Papéis não concedem permissões; handoff identifica escopo e evidência. |
| T003 | Criar skills discovery, constitution, specify, clarify, plan, tasks e analyze. | Skills passam formato e funcionam sem invocar comando ausente. |
| T004 | Criar skills de implementação assistida com estado de revisão, sem declarar done antes de F007. | Implementação assistida não declara tarefa concluída antes de gate disponível. |
| T005 | Implementar skill list/validate e resolução de referências. | Validador rejeita nome inválido e referência fora do catálogo. |
| T006 | Criar presets NestJS/Fastify, Next.js/Tailwind, monorepo e Python. | Presets são recomendações versionadas, independentes de código consumidor. |
| T007 | Implementar preset apply com preview e resolução explícita de conflitos. | Preview não escreve; conflito exige resolução; fontes intactas. |
| T008 | Criar evals de acionamento, qualidade das saídas e uso indevido das skills. | Evals registram cenários positivos e negativos sem confundir score com garantia. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
