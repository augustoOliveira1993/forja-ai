# Segurança e requisitos não funcionais

| ID | Requisito e critério inicial |
|---|---|
| NFR-01 | CI em Windows/Linux/macOS: init, doctor, upgrade, validação e CLI E2E passam nos três SOs. |
| NFR-02 | `init` repetido não altera arquivos iguais; conflito em arquivo editado preserva original e gera relatório. |
| NFR-03 | Em fixture de 100 features e 1.000 tarefas, status e análise p95 <= 3 s em runner de referência documentado; medir antes de otimizar. |
| NFR-04 | Contexto máximo configurável; testes asseguram exclusão de arquivos sensíveis conhecidos, limite de bytes e bloqueio de regra obrigatória excedente. |
| NFR-05 | Nenhum comando padrão envia conteúdo para rede ou requer API key; integrações externas opt-in. |
| NFR-06 | Arquivo fora da raiz, path traversal, junction/symlink de escape e arquivo gerenciado com conflito são recusados e testados. |
| NFR-07 | Estado inválido não corrompe o original; falhas simuladas entre escrita/rename/journal permitem recuperação. |
| NFR-08 | Todos os gates obrigatórios têm evidência recente e rastreabilidade; zero critérios obrigatórios sem cobertura. |
| NFR-09 | Logs estruturados com correlação e redação; sem dump de variáveis de ambiente, chaves ou conteúdo completo por padrão. |
| NFR-10 | Schemas versionados; versão futura desconhecida falha com instrução de atualização, sem downgrade implícito. |
| NFR-11 | Cobertura alvo >= 85% linhas/branches no núcleo de políticas, estados e parsers; testes negativos específicos têm precedência sobre a métrica. |
| NFR-12 | Build do tarball, smoke test de instalação limpa e manifesto de licenças/dependências antes de release. |

Threat model mínimo: prompt injection por documentação/arquivos/MCP; vazamento de `.env`/certificados/tokens; traversal e symlink escape; comandos arbitrários via config/templates; ataque a dependências e skills; sobrescrita destrutiva; aprovação obsoleta; concorrência e conflitos de merge. Medidas: allowlist, isolamento quando disponível, validação de schemas, revisão de scripts, hashes e pinagem de dependências, CI, aprovação scoped, diff preview, journal e registro de eventos. Limitação fundamental: o framework não controla sozinho ações externas que um agente ou usuário possa executar fora dele; reforçar por permissões do host, sandbox e políticas do repositório.
