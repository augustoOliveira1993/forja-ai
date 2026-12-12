# Contrato da CLI e das skills

Os comandos seguintes são contratos propostos, ainda não disponíveis. Todos aceitam `--help`; comandos de leitura oferecem `--json` (stdout exclusivo para JSON, logs em stderr). Operações de escrita oferecem `--dry-run` quando pertinente. `--non-interactive` falha quando a entrada necessária estiver ausente; não pressupõe aprovação.

| Comando | Comportamento | Versão-alvo |
|---|---|---|
| `forja init [path] --profile standard --agent codex` | Cria estrutura sem alterar fontes; detecta conflitos | 0.1 |
| `forja doctor` | Diagnostica runtime, Git, estrutura e adaptadores sem enviar dados | 0.1 |
| `forja config validate` | Valida configuração e versão de schema | 0.1 |
| `forja agent list` / `forja agent install codex` | Lista capacidades e instala skills com manifesto | 0.1 |
| `forja update --dry-run` | Planeja atualização de arquivos gerenciados | 0.1 |
| `forja feature create <slug>` | Reserva ID e cria templates | 0.2 |
| `forja feature list` / `forja status` | Exibe estado e bloqueios | 0.2 |
| `forja spec validate F001` | Valida estrutura, IDs e cobertura | 0.2 |
| `forja analyze F001` | Relatório determinístico sem alterar specs | 0.2 |
| `forja approve F001` | Registra aprovação explícita da revisão | 0.2 |
| `forja task next F001` | Identifica próxima tarefa elegível | 0.2 |
| `forja task start F001 T001` | Reserva tarefa e registra baseline | 0.2 |
| `forja task finish F001 T001` | Valida evidências e transição | 0.5 |
| `forja task block F001 T001 --reason ...` | Registra bloqueio recuperável | 0.2 |
| `forja workflow next F001` | Indica próximo estágio e guardas | 0.2 |
| `forja skill list` / `forja skill validate <path>` | Gerencia catálogo e valida formato | 0.3 |
| `forja preset list` / `forja preset apply <id>` | Recomenda configuração e documentos | 0.3 |
| `forja context build F001 --task T001` | Seleciona contexto e produz handoff | 0.4 |
| `forja checkpoint save F001 T001` / `forja resume F001` | Persiste e verifica baseline da sessão | 0.4 |
| `forja quality run F001 --task T001` | Executa checks autorizados e coleta evidências | 0.5 |
| `forja validate F001` | Relatório de aceitação e falhas | 0.5 |
| `forja artifact register <path>` / `forja artifact list` | Registra arquivos, fontes e hashes | 0.6 |
| `forja integration status` / `forja mcp serve` | Integrações e servidor local | 0.7 |
| `forja dashboard` | Abre dashboard local opcional | 0.8 |
| `forja run F001 --dry-run` | Planeja orquestração de execução opcional | 0.9 |
| `forja migrate --dry-run` | Mostra migração de schema sem escrever | 1.0 |

Códigos de saída: 0 sucesso; 1 falha inesperada; 2 entrada/config inválida; 3 gate não passou; 4 conflito/lock; 5 ação não autorizada; 6 incompatibilidade de versão. Erros possuem `code`, `message`, `details` sanitizados, `hint`; comando de leitura pode retornar 0 com `status: blocked` quando a consulta foi bem-sucedida.

### 6.1 Instalação e bootstrap (após implementar e publicar)

```powershell
npm install -g @forja-ai/cli
forja --version
forja init . --profile standard --agent codex
forja doctor
forja feature create authentication
```

Durante desenvolvimento usar `pnpm install`, `pnpm build`, `pnpm test`, `pnpm --filter @forja-ai/cli pack` e instalar o tarball em diretório temporário limpo. Nome de pacote sujeito à disponibilidade. Testar instalação real em PowerShell e shells POSIX, sem depender de symlinks privilegiados.

### 6.2 Skills e papéis

As skills são procedimentos carregáveis pelo agente; a CLI é a camada determinística que gerencia arquivos, validação e estado. Uma skill não deve inventar comandos: todos os comandos usados em suas instruções devem existir na versão correspondente.

| Skill | Papel responsável | Entrada → saída |
|---|---|---|
| `forja-discover` | Product Owner | ideia → visão, riscos e escopo |
| `forja-constitution` | Arquiteto | regras → constituição |
| `forja-product` | Analista | visão → regras de negócio |
| `forja-design` | UX | requisitos → fluxos e protótipos |
| `forja-specify` | Analista | demanda → spec com IDs |
| `forja-clarify` | Analista | lacunas → decisões e perguntas |
| `forja-plan` | Arquiteto | spec → plano, testes e ADRs |
| `forja-tasks` | Orquestrador | plano → DAG de tarefas |
| `forja-analyze` | Revisor | artefatos → achados determinísticos e semânticos distintos |
| `forja-implement` | Dev backend/frontend | tarefa aprovada → diff limitado e evidências |
| `forja-test` | QA | critérios → testes e execução |
| `forja-review` | Revisor | diff → achados e recomendações |
| `forja-security` | Segurança | risco/diff → ameaças e remediações |
| `forja-validate` | QA | evidências → relatório de aceitação |
| `forja-artifact` | Designer/Arquiteto | fontes → HTML/Mermaid/documentação |
| `forja-release` | DevOps | estado validado → checklist e notas |
| `forja-bugfix` | Dev/QA | reprodução → teste regressivo e correção |
| `forja-refactor` | Arquiteto/Dev | dívida técnica → plano e garantias de comportamento |
| `forja-resume` | Orquestrador | checkpoint → próxima ação segura |

No MVP, papéis são instruções em uma sessão de IA, não processos autônomos. A primeira distribuição inclui somente skills suportadas pelo MVP, adicionando as demais junto com os engines. Skills seguem `SKILL.md` com front matter `name` e `description`; referências detalhadas em `references/`, scripts mínimos e testados em `scripts/` quando necessário. Exemplo:

```markdown
---
name: forja-specify
description: Especifica uma funcionalidade Forja a partir da demanda e da constituição. Use antes do planejamento, sem editar código-fonte.
---
# Especificar funcionalidade
1. Localize a raiz e valide a configuração.
2. Leia a constituição, a demanda e apenas referências relevantes.
3. Crie ou atualize spec.md com requisitos REQ, critérios AC e exclusões.
4. Execute `forja spec validate <feature-id>`.
5. Registre lacunas; não implemente código nesta etapa.
```

O adaptador Codex instala no escopo do projeto em `.agents/skills/` e, mediante pedido explícito, no escopo de usuário `~/.agents/skills/`. Confirmar detecção no CLI/Desktop durante F002; não confundir instalação de skill com registro de um comando slash nativo. Invocação no agente pode ser `$forja-specify` quando suportado. `AGENTS.md` contém apenas instruções essenciais e um bloco gerenciado delimitado; preservar conteúdo preexistente. Adaptador manual gera handoff sem depender de ferramenta específica.
