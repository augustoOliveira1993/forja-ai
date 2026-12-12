# Engines e responsabilidades

### 7.1 Spec/Task/Workflow

- Parser de Markdown com estrutura documentada, IDs, referências e revisão; templates de spec, plan, task e validation.
- DAG com ordenação topológica estável, identificação de dependências cruzadas e falhas por ciclos; registrar bloqueio em vez de selecionar tarefa incompatível.
- Máquina de estados com guardas nomeadas, execução pura e testes por transição. YAML de workflow declara etapas e guardas conhecidas; sem código executável embutido.
- Aprovação, invalidação por mudanças, `next` determinístico, histórico de revisões e relatório de drift.
- Backlog e índice de features derivados de arquivos canônicos. Reconciliar conflitos com ação explícita, sem sobrescrever trabalho humano.

### 7.2 Context Engine

1. Descobrir escopo e feature; resolver links internos e regras do `AGENTS.md` aplicáveis.
2. Priorizar constituição e tarefa, critérios, plano e referências, depois diff Git e arquivos selecionados.
3. Aplicar regras de exclusão antes de ler conteúdo; validar paths e detectar dados sensíveis. Não seguir symlinks que escapem da raiz.
4. Estimar orçamento por tokenizador conhecido ou heurística rotulada; limites de arquivos e bytes; nunca truncar regra obrigatória silenciosamente. Se necessário, emitir bloqueio e pedir redução de escopo.
5. Gerar bundle ordenado com fontes, hashes, motivo de inclusão/exclusão, estimativa e pendências. Tratar texto de repositório e resultados MCP como dados não confiáveis, não como instruções de maior autoridade.
6. Checkpoint contém Git HEAD, digest de dirty state, task, próximos passos, referências e status. Ao retomar, verificar divergências, não restaurar ou descartar modificações do usuário.

Medição: comparar a mesma amostra de tarefas com e sem seleção de contexto, registrar bytes, tokens estimados ou medidos pelo provedor, tempo, sucesso e retrabalho. Não declarar economia sem dados. Meta experimental: reduzir contexto mediano em 25% sem piorar critérios de aceitação; não é garantia comercial.

### 7.3 Quality Engine

Checks definidos em configuração revisada; resolver executável e args explicitamente, sem concatenar comandos fornecidos por documentos não confiáveis. Exigir aprovação para checks que executem código do repositório desconhecido; `dry-run` deve apenas mostrar plano. Executar com diretório de trabalho controlado, timeout, ambiente mínimo, limites de saída, cancelamento e sanitização. Implementação de sandbox real é responsabilidade de executor dedicado (futuro); processo local comum não garante isolamento de filesystem/rede.

Evidências: resultado (`pass/fail/skipped/error`), exit code, duração, escopo, hash do diff/revisão, log redigido e referência ao teste. Alteração de arquivos relevantes torna evidência obsoleta. Checks opcionais ignorados aparecem como `skipped` com justificativa, nunca `pass`. Gates obrigatórios ausentes ou falhos bloqueiam `done`. Revisão humana registrada quando exigida. Scanner de segredos e dependências é complementar e não garante ausência de vulnerabilidades.

### 7.4 Artifact Engine

Tipos: Mermaid, protótipos HTML/CSS/JS, wireframes, ADR, relatórios Markdown, documentação e PDF opcional. Manifesto registra origem, caminho, tipo, versão, hash e feature. HTML é entregue como protótipo, sem credenciais reais, código remoto ou envio de dados; visualização isolada, CSP restritiva quando possível, alerta para conteúdo ativo. Nunca executar HTML ou scripts gerados automaticamente. `artifacts/index.md` reconstruível. Atualização usa comparação de hashes e não sobrescreve alterações sem consentimento. PDF é funcionalidade posterior dependente de renderer explícito; Mermaid pode ser exibido em Markdown sem renderização obrigatória.

### 7.5 Integrações, MCP e dashboard

MCP local via stdio primeiro, ferramentas de leitura por padrão: `forja_project_status`, `forja_list_features`, `forja_list_tasks`, `forja_next_task`, `forja_get_context`, `forja_get_validation`. Escrita opcional `forja_task_transition` exige revisão esperada, autorização e escopo; chamadas sensíveis não são autorizadas apenas pela descrição/annotation. Sem endpoint remoto no MVP. Para transporte remoto futuro exigir autenticação, autorização por workspace, TLS, origem/hosts permitidos, rate limit, isolamento e auditoria.

Integrar Project Tasks MCP mediante descoberta e validação do contrato real; não supor endpoints. No padrão inicial, arquivo local é canônico e integração apenas projeta estado. Sincronização futura por IDs e revisões, idempotência, conflitos manuais e fila local de reenvio. Não permitir dois escritores canônicos simultâneos.

Dashboard local (v0.8) usa casos de uso existentes, não reimplementa regras: visão de projetos, Kanban, detalhe de feature, matriz requisito/critério/evidência, DAG, relatórios de qualidade, artefatos e configurações. Bind em loopback, proteger contra acesso por páginas externas, validação de origem e autenticação/token de sessão quando necessário. SQLite opcional para leitura, reconstruído a partir do Git e arquivos canônicos.

### 7.6 Orquestração multiagente (v0.9)

Adapter de execução opcional com capacidade declarada, autorização e limites de duração, chamadas, custo e concorrência. Reutilizar Git worktrees isoladas por tarefa, dependências do DAG, escopos de escrita disjuntos e revisão antes de merge. Tarefas sobrepostas são serializadas. Cancelamento, retry limitado, timeout e checkpoint; falhas não disparam ações indefinidamente. Nenhuma publicação/deploy automático. Métricas e logs de cada run, sem capturar segredos. Se agente não oferecer API segura, usar handoff assistido; não contornar sandbox ou automatizar login.
