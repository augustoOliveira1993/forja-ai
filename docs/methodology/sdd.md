# Metodologia SDD

```mermaid
flowchart TD
    D[Discovery e constituição] --> S[Especificar]
    S --> CL{Há lacunas relevantes?}
    CL -- Sim --> Q[Clarificar] --> S
    CL -- Não --> P[Planejar]
    P --> T[Dividir tarefas]
    T --> AN[Analisar consistência]
    AN --> OK{Gates de planejamento?}
    OK -- Não --> S
    OK -- Sim --> AP[Aprovação vinculada à revisão]
    AP --> I[Implementar tarefa]
    I --> V[Testar e validar]
    V --> PASS{Evidências suficientes?}
    PASS -- Não --> I
    PASS -- Sim --> MORE{Restam tarefas?}
    MORE -- Sim --> I
    MORE -- Não --> R[Revisão e entrega]
    R --> M[Manutenção e detecção de drift]
    M --> S
```

| Etapa | Entrada | Saída mínima | Regra de passagem |
|---|---|---|---|
| Discovery | Intenção, problema | Visão, escopo e riscos | Objetivos identificados |
| Constitution | Regras organizacionais | Princípios versionados | Aprovação humana inicial |
| Product/Design | Visão e usuários | Regras e protótipos, se aplicável | Escopo claro |
| Specify | Demanda | REQ, histórias, AC e NFR | IDs únicos; sem lacuna crítica |
| Clarify | Lacunas | Decisões e perguntas resolvidas | Bloqueios explicitados |
| Plan | Spec e constituição | Arquitetura, impactos, estratégia de testes | Rastreabilidade e riscos tratados |
| Tasks | Plano | DAG de tarefas, dependências | Sem ciclos ou IDs inválidos |
| Analyze | Documentos | Relatório de consistência | Sem erro bloqueante |
| Approve | Revisões e análise | Aprovação vinculada a hashes | Aprovação válida conforme perfil |
| Implement | Tarefa autorizada | Diff e checkpoint | Escopo e dependências respeitados |
| Test/Review | Diff e critérios | Evidências e achados | Gates obrigatórios aprovados |
| Validate | Evidências | Relatório de aceitação | Todos os critérios cobertos |
| Release | Feature validada | Checklist, notas e versão | Autorização separada para publicar |
| Maintain | Mudança ou incidente | Nova revisão/feature | Drift identificado e tratado |

### 4.1 Perfis e risco

| Perfil | Fluxo | Gates padrão |
|---|---|---|
| Lite | Spec → tarefas → implementação → validação | Critérios, escopo, evidência; plano compacto |
| Standard (default) | Constituição → spec → clarify conforme necessidade → plan → tasks → analyze → approve → implement → test → validate | Lint, typecheck, testes aplicáveis, rastreabilidade, segurança básica |
| Enterprise | Standard + produto, design, ADRs, threat model, revisões independentes e release | Política organizacional, segregação de aprovação, auditoria e evidências |

Lite não desativa segurança fundamental. Mudanças com migração destrutiva, autenticação, dados sensíveis, deploy ou permissões elevam o nível mínimo de controle. Hotfix permite documentação compacta e aprovação de emergência, mas exige registro e regularização posterior. O perfil não é um mecanismo de segurança inviolável: CI e permissões do SO/Git devem reforçar políticas.

### 4.2 Estado, revisões e retomada

Feature: `draft -> specified -> planned -> tasked -> analyzed -> approved -> in_progress -> verifying -> done`; `blocked` é estado auxiliar com motivo e etapa anterior; `archived` encerra sem apagar histórico. Não pular estágios obrigatórios; transições calculadas pelo perfil. Mudança de spec, constituição, plano ou DAG invalida aprovação correspondente; feature entregue com mudança nova abre revisão explícita.

Task: `pending -> ready -> in_progress -> review -> done`; `blocked`, `failed`, `cancelled` com motivo; `ready` exige dependências `done` e aprovação válida. Só `done` quando existe evidência exigida e critérios vinculados. A aprovação de planejamento usa hash de requisitos, constituição, plano e definição imutável das tarefas, excluindo status mutáveis; aprovação de execução sensível inclui ação, escopo e expiração. CI verifica o estado a partir dos arquivos versionados, sem confiar em cache local.

Lock exclusivo por workspace para escrita de tarefas no MVP; escrita temporária e rename atômico, validação do hash esperado (compare-and-swap), recuperação explícita de locks órfãos e detecção de conflitos Git. Não assumir que transações em múltiplos arquivos são atômicas: usar journal de intenção/recovery, projeções reconstruíveis e testes de falha parcial. Proibir execução paralela no mesmo workspace inicialmente.
