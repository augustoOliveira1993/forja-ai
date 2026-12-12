# F001 — Fundação e CLI

Status: aprovada para implementação · Revisão: 2 · Versão-alvo: 0.1.0

## Objetivo

CLI executável a partir de tarball; CI verde nos três sistemas.

Dependências: —.

## Requisitos

- **REQ-001** — Registrar ADR de arquitetura, runtime e licença em docs/adr/.
- **REQ-002** — Criar workspace, TypeScript strict, lint, format, Vitest e Turbo.
- **REQ-003** — Criar contracts, core e application com dependências unidirecionais.
- **REQ-004** — Implementar erros tipados, códigos de saída e logger sanitizado.
- **REQ-005** — Criar CLI, help, version e suporte a JSON.
- **REQ-006** — Implementar resolução de raiz de workspace e validação de caminhos.
- **REQ-007** — Criar schemas v1 de configuração e manifesto.
- **REQ-008** — Configurar CI Windows/Linux/macOS, build e smoke test do tarball.

## Critérios de aceitação

- **AC-001** (REQ-001) — Refinar os ADRs existentes 0001–0003 sem duplicá-los; registrar alternativas, fontes oficiais, versões observadas, limites e status. Nenhum aceite humano é presumido.
- **AC-002** (REQ-002) — Após autorização para instalar dependências, lockfile fixado e scripts lint/format/typecheck/test/build executam; existem somente os pacotes contracts, core, application, workspace e cli, com build do CLI configurado.
- **AC-003** (REQ-003) — Teste de fronteiras impede importação de infraestrutura pelo domínio; contratos públicos compilam.
- **AC-004** (REQ-004) — Erros mapeiam códigos 0–6; teste com token fictício comprova redação; logs vão para stderr e não contaminam stdout.
- **AC-005** (REQ-005) — `forja --help`, `forja --version` e `forja version --json` retornam 0; comando desconhecido retorna 2; JSON é parseável e stdout contém somente JSON.
- **AC-006** (REQ-006) — A raiz Forja é localizada pelo marcador `.forja/config.yaml`; fixtures cobrem raiz válida/ausente, traversal e escape por symlink/junction, com paths inválidos recusados.
- **AC-007** (REQ-007) — Config v1 e manifesto v1 válidos passam; versão futura, campos desconhecidos/inválidos e campos obrigatórios ausentes falham.
- **AC-008** (REQ-008) — Workflow define jobs Windows/Linux/macOS; o tarball npm contém o bin executável e passa instalação limpa mais smoke help/version. F001 só é concluída após CI verde nos três SOs; resultados remotos só são registrados quando observados.

## Escopo e exclusões

Somente os requisitos desta feature. A CLI limita-se a help/version/JSON e fundação de contratos, domínio, aplicação e workspace. `init`, `doctor`, `config validate`, adapters, engines, MCP, dashboard e demais comandos do contrato ficam fora de F001. Não antecipar fases posteriores. Requisitos não funcionais aplicáveis em `docs/security/threat-model.md`; definição de pronto em `docs/quality/testing.md`. A revisão detalha erros, entradas, saídas e exemplos sem modificar IDs. Se uma dependência estiver ausente ou uma decisão crítica não aprovada, registrar bloqueio.

## Aprovação

Aprovada pelo usuário via chat em 2026-12-11 12:40 UTC para executar T001–T008 no escopo F001. Digest canônico e restrições estão em `docs/development/progress.md`; licença e namespace permanecem propostas conforme ADR-0003.
