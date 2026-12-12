# Estratégia de testes

| Nível | Casos obrigatórios |
|---|---|
| Unitário | Schemas, políticas, hashes canônicos, estados, DAG, seleção de contexto e parsers. |
| Integração | Filesystem real temporário, Git local, locks, recovery, runner de checks, manifestos. |
| Contrato | Cada adapter, TaskProvider e ferramentas MCP; versões incompatíveis e campos inválidos. |
| E2E CLI | init → create → spec → plan → tasks → analyze → approve → start → quality → finish → validate; falhas e retomada. |
| Segurança | Traversal, symlink/junction, injeção de shell, prompt injection, redaction, aprovação obsoleta, dependência maliciosa simulada. |
| Evals de agentes | Seleção de skill, fidelidade à spec, respeito a escopo, evidência, contexto mínimo, comparação de respostas. |
| Instalação | Tarball em ambiente limpo nos três SOs, upgrade repetido, conflito de arquivo, rollback. |
| Desempenho | Fixture de 100 features/1.000 tasks; registrar baseline, hardware e p95. |

Definition of Done por feature: spec revisada; AC com rastreabilidade; implementação no escopo; lint/typecheck/testes aplicáveis aprovados; verificações de segurança; evidências vinculadas à revisão; docs/CHANGELOG atualizados; nenhum gate obrigatório pendente; aprovação exigida registrada. Se um teste não puder ser executado, marcar pendente e justificar, nunca inventar saída. Cada etapa deve ter demonstração reproduzível.
