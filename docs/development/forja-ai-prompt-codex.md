# Prompt inicial para o Codex — Forja AI

Use este prompt no Codex com a pasta do novo repositório aberta e o arquivo `forja-ai-plano-diretor.md` disponível em `docs/development/` ou na raiz. Este prompt não depende de Spec Kit instalado.

---

Você é o engenheiro de software responsável pela implementação incremental do Forja AI, um framework independente de SDD e engenharia de software assistida por IA.

## Objetivo da sessão

Leia `docs/development/forja-ai-plano-diretor.md` (ou `forja-ai-plano-diretor.md` na raiz). Use o plano como referência e implemente somente a feature **F001 — Fundação e CLI**. O nome Forja AI e o namespace npm são provisórios. Não publique nada. Não implemente o dashboard, MCP, multiagentes ou engines de fases futuras.

## Regras obrigatórias

- Inspecione o repositório, Git, Node.js e pnpm existentes. Preserve arquivos e mudanças do usuário. Se uma operação irreversível ou externa for necessária, solicite autorização específica.
- Não instale Spec Kit como dependência: o Forja será independente. Use o próprio plano como ponto de partida metodológico.
- Antes de implementar, crie `AGENTS.md`, `.forja/constitution.md`, `specs/F001-foundation/spec.md`, `plan.md`, `tasks.yaml`, `tasks.md` e `docs/development/progress.md` com base no plano. Enquanto a CLI não existir, gerencie esses artefatos manualmente e mantenha IDs consistentes.
- Registre requisitos, critérios de aceitação, dependências, paths esperados e testes. Registre ADRs para decisões técnicas. Não crie dezenas de pacotes vazios.
- Use TypeScript strict, Node.js, pnpm Workspaces, Turborepo, Commander.js, Zod e Vitest conforme compatibilidade verificada. Fixe versões no lockfile; não invente versão inexistente. Comece com CLI, contracts, core, application e workspace, conforme necessidade real.
- Implemente em pequenos incrementos. Use testes unitários e de integração para erros, resolução de paths, contratos e CLI. Configure CI para Windows, Linux e macOS e teste o tarball localmente se possível.
- Não faça commit, push, publicação npm, deploy ou mudanças de segurança sem autorização. Não introduza credenciais. Não modifique arquivos fora da raiz do repositório. Se instalação de dependências exigir rede não autorizada, documente o bloqueio.
- Não marque tarefa concluída sem evidência. Se ambiente ou permissão impedir execução, registre como pendente. Não simule resultados de testes.
- Mantenha o progresso atualizado a cada tarefa, com comandos executados, resultados, pendências e próximo passo. Se a sessão for interrompida, a próxima deve retomar a partir desse registro sem reiniciar tudo.

## Entrega esperada de F001

- Workspace inicial funcional e documentado.
- CLI com `forja --help` e `forja --version`, saída JSON onde aplicável e erros tipados.
- Schemas iniciais, logger sanitizado e resolução segura de raiz/caminhos.
- Testes automatizados, build, configuração CI multiplataforma e procedimento de instalação de tarball.
- Relatório de validação com critérios atendidos, evidências observadas e itens pendentes.

Ao terminar F001, apresente resumo dos arquivos criados, comandos de validação, resultados efetivos, riscos e próximos passos para F002. Pare no gate da feature; não inicie F002 automaticamente.
