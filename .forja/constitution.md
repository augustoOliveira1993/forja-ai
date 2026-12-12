# Constituição do Forja AI

Princípios obrigatórios, identificados para rastreabilidade:

- **C-01 — Especificação antes da implementação:** mudanças funcionais requerem intenção, critérios e tarefas, ajustados ao perfil de risco.
- **C-02 — Uma fonte de verdade:** requisitos vivem nas specs, decisões nos ADRs, tarefas no registro canônico; índices e dashboards são derivados.
- **C-03 — Agnosticismo:** núcleo não importa SDK de LLM, framework web, ORM ou implementação de adaptador.
- **C-04 — Segurança por padrão:** menor privilégio; nenhum segredo em logs, prompts exportados ou Git; operações sensíveis exigem aprovação vinculada ao escopo.
- **C-05 — Evidência antes de conclusão:** nenhum teste ou tarefa é marcado aprovado apenas pela afirmação da IA.
- **C-06 — Compatibilidade:** Windows/Linux/macOS, caminhos portáveis, configurações versionadas e migrações explícitas.
- **C-07 — Contexto mínimo:** carregar somente o necessário, preservando regras obrigatórias e referências; não ocultar conflitos.
- **C-08 — Simplicidade:** construir capacidades por necessidade comprovada; monólito modular antes de serviços distribuídos.
- **C-09 — Reprodutibilidade:** builds, testes, comandos e fixtures reproduzíveis; dependências fixadas pelo lockfile.
- **C-10 — Controle humano:** edição de requisitos aprovados invalida aprovações afetadas; ações irreversíveis não são implícitas.
- **C-11 — Transparência:** distinguir resultados observados, inferências do agente, propostas e verificações pendentes.
- **C-12 — Evolução:** SemVer, changelog, testes de contrato e política de descontinuação.

Mudanças na constituição exigem ADR, revisão explícita e atualização dos documentos dependentes; não enfraquecer um princípio apenas para passar um gate.
