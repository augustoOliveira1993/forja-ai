# Workflow refactor

Fluxo: caracterização → spec → plan → aprovação → refatoração incremental → testes de equivalência.

Guardas: dependências, revisão e autorização válidas; gates obrigatórios; operações externas exigem autorização separada. Falha bloqueia próxima etapa. F004 implementará estados e workflow YAML.
