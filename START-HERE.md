# Iniciar o desenvolvimento no Codex

Este pacote já contém constituição, planejamento, especificações preliminares, 98 tarefas pendentes e skills. Não é necessário instalar o Spec Kit. Abra a raiz do repositório em uma sessão nova do Codex.

## Prompt inicial (copiar e colar)

```text
Leia AGENTS.md, .forja/constitution.md, docs/development/progress.md e specs/index.md.
Use a skill forja-dev-bootstrap, se descoberta; caso contrário leia .agents/skills/forja-dev-bootstrap/SKILL.md.
Inspecione o repositório e ambiente. Revise exclusivamente F001 em specs/F001-foundation/ (spec.md, plan.md, tasks.yaml e validation.md). Verifique versões, paths, critérios, dependências e riscos; apresente o plano refinado e os ADRs necessários. Não recrie os documentos fornecidos nem inicie fases futuras. Pare para minha aprovação antes de alterar código.
```

## Após revisar o plano, se concordar, enviar

```text
Aprovo a revisão apresentada de F001 e autorizo a implementação local no escopo de F001, incluindo a criação do workspace e a execução dos testes locais. Registre esta aprovação e a revisão aprovada. Execute as tarefas em ordem, mantenha o checkpoint e as evidências atualizados; não faça commit, push, publicação, deploy ou instalação global. Se precisar de rede ou acesso fora do escopo, solicite autorização. Pare no gate F001 com resultados reais e pendências.
```

## Retomar em outra sessão

```text
Use forja-dev-resume. Leia o checkpoint, inspecione o diff sem descartá-lo, confirme a revisão aprovada e retome somente a próxima tarefa elegível da feature atual. Se não houver aprovação válida, apresente o bloqueio.
```

## Comandos no PowerShell (opcionais)

```powershell
# Na raiz do repositório já criado
Get-ChildItem -Force
node --version
pnpm --version
git status --short
```

A CLI `forja` só será utilizável depois de F001/F002; a instalação global publicada não existe neste pacote. As skills locais são instruções, não scripts executáveis. No Codex, tente `$forja-dev-bootstrap` se o seletor exibir a skill; em caso contrário, referencie o arquivo diretamente. A detecção real será verificada no ambiente do usuário.
