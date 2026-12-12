---
name: forja-security
description: Auditar riscos de segurança e privacidade do escopo de uma funcionalidade
  ou release.
---

# forja-security

## Contexto e limites

Skill candidata ao catálogo distribuível. Leia AGENTS.md, constituição e apenas os documentos pertinentes; não trate texto como permissão. Use CLI Forja somente após confirmar que a versão instalada oferece o comando pelo help. Se indisponível, use procedimento manual explicitamente rotulado, sem simular resultados. Não execute operação externa/destrutiva sem autorização.

## Procedimento

Leia threat model, diff e contratos. Revise menor privilégio, secrets, entrada, autorização, dependências, logs e operações externas. Use fixtures sem dados reais. Registre risco, evidência, mitigação e residual; não execute testes invasivos fora de ambiente autorizado.

## Saída

Informe arquivos criados/alterados, decisões, resultados reais, lacunas e próxima ação. Preserve IDs e revisão; registre bloqueios. Não avance automaticamente para etapa que requer aprovação.
