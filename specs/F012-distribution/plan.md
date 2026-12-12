# F012 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F001–F011.

## Abordagem

Instalação, upgrade, migração e fluxo completo passam nos pilotos e matriz de CI.

Referências específicas em `docs/`: quality/product-acceptance.md, development/pilots.md, development/risks.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Definir política SemVer, suporte, migrações e depreciação. | Política SemVer e migração explicita compatibilidade e depreciação. |
| T002 | Implementar migrate com preview, backup e rollback testado. | Preview não escreve; backup/rollback e versão futura testados. |
| T003 | Revisar threat model, dependências, licenças e SBOM. | Threat model atualizado; SBOM e licenças revisados com pendências. |
| T004 | Concluir documentação de instalação, atualização, recuperação e exemplos. | Instalação, upgrade e recovery reproduzíveis por documentação. |
| T005 | Executar piloto greenfield, legado e monorepo Saldo em Dia em ambiente autorizado. | Pilotos autorizados têm evidências; piloto indisponível permanece pendente. |
| T006 | Executar matriz E2E, desempenho e testes de regressão completos. | Matriz, E2E e p95 registrados com ambiente e resultados. |
| T007 | Verificar namespace npm, marca e licença; configurar publicação com aprovação. | Nome/licença/namespace verificados; publicação exige aprovação separada. |
| T008 | Gerar release candidate, checksums, changelog e checklist de publicação. | RC e checksums gerados localmente, changelog e checklist completos. |
| T009 | Publicar somente após autorização explícita; criar issue template e política de vulnerabilidades. | Publicação apenas se autorizada; se não, tarefa bloqueada, sem alegar release. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
