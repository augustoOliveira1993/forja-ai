# Visão do produto

Criar uma plataforma local-first de engenharia de software orientada a especificações (SDD), independente de linguagem e fornecedor de IA. Ela organiza o ciclo de vida do software, instala skills, prepara contexto, registra decisões, controla tarefas e verifica resultados. Deve funcionar com projetos novos e existentes, em Windows, Linux e macOS, sem depender do Spec Kit, de uma conta de API ou de um servidor central para as funções básicas.

### Objetivos

- Transformar intenção em requisitos rastreáveis, planos técnicos, tarefas implementáveis e evidências verificáveis.
- Preservar especificações e decisões no Git; permitir retomada após interrupções e troca de agente.
- Oferecer fluxos Lite, Standard e Enterprise sem impor a mesma burocracia a todos.
- Separar regras do framework, adaptadores de agentes e presets tecnológicos.
- Reduzir contexto redundante por seleção progressiva, sem prometer percentuais de economia não medidos.
- Integrar artefatos HTML, Mermaid, documentos, testes, segurança, Git e MCP.
- Evoluir de CLI determinística para dashboard e execução multiagente opcional.

### Usuários e casos de uso

| Perfil | Caso de uso |
|---|---|
| Desenvolvedor solo | Criar um projeto, especificar uma feature, implementar e retomar no Codex. |
| Arquiteto | Definir constituição, ADRs, contratos, presets e decisões de arquitetura. |
| Equipe | Revisar especificações, aprovar mudanças, distribuir tarefas e auditar evidências. |
| QA/Segurança | Executar gates, rastrear requisitos e identificar desvios entre código e especificação. |
| Mantenedor | Atualizar framework e skills em projetos existentes sem sobrescrever customizações. |

### Não objetivos do MVP

Não criar LLM próprio, IDE, gerenciador Git, plataforma SaaS, banco central, fila distribuída, sistema de autenticação multiusuário ou agente autônomo que opere sem autorização. Não executar deploy, publicar pacotes, fazer push, instalar dependências ou modificar código de aplicações automaticamente durante `init`. Não copiar código de outros frameworks sem análise de licença. Não substituir controles de acesso do agente hospedeiro.
