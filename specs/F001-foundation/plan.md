# F001 — Plano técnico

Status: revisão 2 aprovada para implementação em 2026-12-11 12:40 UTC. Dependências: —.

## Abordagem

CLI executável a partir de tarball; CI verde nos três sistemas.

Referências específicas em `docs/`: architecture/overview.md, architecture/contracts.md, usage/cli-contract.md, security/threat-model.md, quality/testing.md e development/execution.md. Respeitar contratos e dependências arquiteturais. Não usar Spec Kit. Manter a estrutura de pacotes proporcional ao trabalho.

## Refinamento proposto para revisão 2

- **Limite da feature:** criar somente `contracts`, `core`, `application`, `workspace` e `apps/cli`; não criar diretórios de engines futuras. A CLI desta fase oferece help, version e uma resposta JSON de versão; `init`, `doctor`, validação de configuração e adapters pertencem à F002.
- **Dependências:** `apps/cli -> application -> core/contracts`; `workspace` implementa as portas da aplicação e depende de contratos. `core` não acessa filesystem, subprocessos ou rede. A composição é explícita, sem framework de DI.
- **Baseline:** Node 24.x LTS, TypeScript strict/ESM e pnpm; registrar `pnpm@12.23.0` como versão local observada. Node local é `24.13.1`; na revisão, o patch LTS publicado mais recente é `24.23.0`, então não atualizar a máquina sem autorização. Fixar versões exatas das dependências no lockfile em T002, depois de conferir compatibilidade e fonte oficial em T001. Candidatos: Turbo, Commander, Zod 4, Vitest com Vite compatível, ESLint e Prettier. Zod 4 tem conversão oficial para JSON Schema; validar equivalência em T007. Inquirer e parser YAML não são necessários para os comandos desta fase.
- **Build/distribuição da CLI:** adicionar esbuild como dependência de build para agrupar o código dos pacotes internos em um bundle ESM Node. Manter dependências externas em `dependencies`; declarar o bin e os arquivos publicados do pacote CLI. Em T008, gerar tarball com `pnpm pack`, instalar em diretório temporário limpo e executar help/version. Isso evita exigir publicação dos pacotes internos; se o smoke revelar limitação do bundle, interromper e revisar a decisão antes de adicionar outra ferramenta.
- **Contrato de schema v1:** config segue o exemplo existente em `docs/architecture/contracts.md` (objeto `project` aninhado, adapters, workflow, context, quality, policies e integrations). Manifesto mínimo: `schemaVersion`, `frameworkVersion` e `files[]` com path relativo e digest SHA-256 hexadecimal. Rejeitar versões futuras e chaves não declaradas; manter JSON Schema derivado/testado junto dos contratos.
- **Raiz/path:** identificar projeto Forja por `.forja/config.yaml`; não criar esse arquivo nesta fase. Resolver caminhos sob a raiz e verificar tanto traversal lexical quanto escape real por symlink/junction; nenhum caminho fora da raiz pode ser retornado.
- **CLI/erros:** fornecer `forja --help`, `forja --version` e `forja version --json`. JSON vai somente para stdout; erros/logs vão para stderr. Mapear os códigos 0–6 documentados, mesmo que alguns só sejam exercitados pelo contrato unitário nesta fase.
- **ADRs:** T001 atualiza ADR-0001/0002/0003 existentes; não cria duplicatas. ADR-0003 mantém nome `@forja-ai/cli` e MIT como propostas até decisão explícita. Sem LICENSE/publicação npm nesta fase; metadado do pacote fica `UNLICENSED` enquanto a licença não for aprovada.
- **Instalação/fixtures:** usar somente diretórios temporários sob a raiz (`.tmp/` ignorado pelo Git); nenhum teste escreve fora do checkout. Não instalar ferramentas globalmente.

Fontes oficiais consultadas em 2026-12-11: [Node.js releases](https://nodejs.org/en/about/previous-releases), [pnpm installation/compatibility](https://pnpm.io/installation), [Turborepo support policy](https://turborepo.dev/docs/support-policy), [Vitest migration requirements](https://vitest.dev/guide/migration/), [Zod JSON Schema](https://zod.dev/json-schema) e [esbuild API](https://esbuild.github.io/api/). Node 24 e pnpm 12 são compatíveis; pnpm 12 suporta Windows, macOS e Linux. Vitest 5 exige Node >=22.12 e Vite >=6.4. O esbuild bundle de Node pode manter dependências externas fora do bundle.

### DAG e ordem sugerida

```text
T001 -> T002 -> T003 -> T004 -> T005 --+
                         +-> T006 -------+-> T008
                         +-> T007 -------+
```

Executar uma tarefa por vez na ordem sugerida T001–T008. T006 e T007 dependem das fronteiras criadas em T003, não da CLI; T008 depende de T005, T006 e T007. Nenhuma tarefa desta revisão autoriza F002.

## Sequência de entrega e testes

| Tarefa | Incremento | Verificação esperada |
|---|---|---|
| T001 | Refinar ADR-0001/0002/0003 existentes com arquitetura, baseline, licença proposta e evidências de versão. | Sem ADR duplicado; alternativas, fontes, versões observadas e limites registrados; nenhum aceite humano presumido. |
| T002 | Criar workspace, TypeScript strict/ESM, lint, format, Vitest/Vite, Turbo e configuração de build da CLI. | Lockfile fixado; scripts lint/format/typecheck/test/build executam; somente pacotes necessários existem. |
| T003 | Criar contracts, core e application com dependências unidirecionais. | Teste de fronteiras impede importação de infraestrutura pelo domínio; contratos públicos compilam. |
| T004 | Implementar erros tipados, códigos de saída e logger sanitizado. | Mapeamento 0–6 testado; token fictício redigido; stdout/stderr separados. |
| T005 | Criar CLI, help, version e suporte a JSON. | Help/version e `version --json` passam em subprocesso real; argumento desconhecido retorna 2. |
| T006 | Criar workspace e resolver raiz/path com validação lexical e física. | Fixtures cobrem marcador, raiz ausente, traversal, symlink/junction; path fora da raiz é recusado. |
| T007 | Criar schemas v1 de configuração e manifesto. | Exemplos válidos passam; versão futura, chaves desconhecidas e campos inválidos/ausentes falham; JSON Schema equivale ao contrato Zod. |
| T008 | Configurar CI Windows/Linux/macOS, build e smoke test do tarball npm. | Bundle inclui módulos internos; bin instala em pasta temporária; help/version passam; gate exige CI verde observado nos três SOs. |

### Estratégia de verificação por tarefa

- T001: revisão humana dos ADRs e compatibilidade nos documentos oficiais; sem teste automatizado.
- T002: `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test` e `pnpm build`.
- T003–T007: testes focados dos contratos, fronteiras, erros, subprocesso CLI, paths adversariais e schemas, além de typecheck/build afetados.
- T008: `pnpm pack`, instalar o `.tgz` em diretório temporário sob `.tmp/` e executar help/version; validar workflow e registrar URLs/status remotos somente se observados.
- Cada tarefa registra comando real, exit code, duração quando disponível, revisão/digest e resultado em `validation.md` e `progress.md`. Dependências de registry só serão instaladas após autorização; CI remoto exige execução observada. Sem macOS local, o job remoto permanece pendente até ser executado.

## Gate e rollback

Validar checks aplicáveis reais e critérios de `spec.md`; documentar evidências por tarefa em `validation.md`. Testar falhas relevantes, preservar alterações preexistentes; revert de mudanças próprias deve ser revisado, nunca reset destrutivo. Nenhum comando externo, instalação global, commit, push ou publicação por implicação. Após aprovação desta revisão, atualizar checkpoint/digest antes do código; parar no gate F001.

## Bootstrap F001 — sequência operacional

- Inspecionar `git status --short`, versões e arquivos existentes. Verificar documentação oficial para versões; registrar ADRs antes de instalar dependências. Se faltar ferramenta ou rede, indicar bloqueio e pedir autorização, não alterar máquina globalmente.
- Criar workspace mínimo e scripts raiz `lint`, `typecheck`, `test`, `build`; configurar ESM, TypeScript strict, exportações públicas e bin do pacote CLI. Fixar packageManager/engines coerentes e lockfile. Não criar dashboard, MCP ou engines futuros.
- Testar CLI em subprocesso real, incluindo stdout/stderr/exit codes. Definir schemas v1 sem exigir `init` antes de F002. Testar tarball npm em pasta temporária autorizada; não executar instalação global.
- Rodar comandos disponíveis localmente, registrar resultados reais. Criar workflow de CI nos três SOs; se não houver runner remoto, registrar pendência, não declarar matriz verde. O gate exige evidências definidas ou revisão humana explícita de pendências sem chamar item incompleto de done.
