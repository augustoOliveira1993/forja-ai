# Riscos e decisões abertas

| Risco | Mitigação |
|---|---|
| Escopo grande demais | MVP até F007; não iniciar dashboard e multiagente antes dos gates. |
| Mudança de caminhos/formatos do Codex | Adaptador isolado, capability detection e testes com versões suportadas. |
| Duplicação com Spec Kit/Project Tasks | Importação e ponte opcionais; fontes canônicas explícitas. |
| Tokens e custo crescentes | Contexto progressivo, limites, evals comparativos; sem API própria no MVP. |
| Agente ignora regras | Verificação determinística, permissões do host e gates CI; declarar limites. |
| Corrupção de arquivos e conflito Git | Hashes, locks, journal, backups e testes de falha. |
| Supply chain de skills | Catálogo revisado, versão/hash, revisão de scripts, não executar automaticamente. |
| Portabilidade | Matriz CI, paths seguros, testes Windows reais e pacote instalado. |
| Concorrência multiagente | Worktrees, escopo, DAG, revisão e merge autorizado. |
| Nome/registro e licença | Pesquisa de disponibilidade e revisão de licenças antes de release. |

Decisões que precisam de validação no bootstrap: nome final, organização npm, licença, runtime suportado, versões exatas de dependências, estratégia de distribuição e capacidades reais dos adaptadores. São decisões propostas, não escolhas já aprovadas pelo usuário. Métricas e compatibilidade precisam de testes. Nenhum código do framework foi implementado neste documento.
