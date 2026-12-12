# F002 — Plano técnico

Status: proposta a refinar antes da implementação. Dependências: F001.

## Abordagem

Init em repositório vazio e existente preserva arquivos; Codex reconhece skill instalada ou limitação documentada.

Referências específicas em `docs/`: architecture/overview.md, architecture/contracts.md, usage/cli-contract.md. Respeitar contratos e dependências arquiteturais. Revisar o DAG, os paths e os checks antes de solicitar aprovação. Manter a estrutura de pacotes proporcional ao trabalho.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Criar templates da constituição, config e AGENTS.md. | Templates têm versão e não contêm placeholders críticos não resolvidos no init. |
| T002 | Implementar escrita atômica, lock e journal de recuperação. | Simular interrupção e concorrência; recuperar journal sem perda do original. |
| T003 | Implementar init com dry-run, relatório de conflitos e manifesto de hashes. | Init repetido é idempotente; dry-run não escreve; conflito preserva original. |
| T004 | Implementar merge seguro de bloco AGENTS.md e .gitignore. | Blocos gerenciados preservam conteúdo humano, não duplicam entradas. |
| T005 | Criar adapter manual e Codex com descoberta de capacidades. | Manual funciona sem IA; capacidades Codex detectadas ou explicitamente desconhecidas. |
| T006 | Instalar skills iniciais por escopo e verificar formato SKILL.md. | Instalação de skill em fixture preserva frontmatter e manifesto; verificar descoberta real quando disponível. |
| T007 | Implementar doctor e config validate. | Doctor não envia dados; config inválida gera diagnóstico e código apropriado. |
| T008 | Implementar update com comparação de hashes e backup de arquivos gerenciados. | Update compara hash base, backup é recuperável; conflito não sobrescreve. |
| T009 | Testar paths com espaços, Unicode, symlinks, junctions e falhas parciais. | Testes de Unicode/espaços/escape e escrita interrompida passam; SO não disponível registrado. |

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo ou publicação por implicação. Atualizar checkpoint e aguardar aprovação para avançar.
