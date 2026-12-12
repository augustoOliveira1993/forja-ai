---
name: forja-dev-implement
description: Implementar uma tarefa aprovada do próprio framework, com checkpoints
  e evidências; usar somente após revisão do escopo.
---

# forja-dev-implement

1. Confirme aprovação válida e dependências concluídas. Se ausentes, pare e informe o bloqueio.
2. Escolha a primeira tarefa elegível no YAML. Inspecione diff e paths permitidos; registre baseline e status in_progress.
3. Implemente somente o escopo da tarefa com testes. Não altere fonte alheia ou segurança; não faça commit/push.
4. Execute checks reais disponíveis e registre evidência em validation.md. Atualize YAML e projeção Markdown, preservando IDs. Falha ou teste não executado não é sucesso.
5. Atualize checkpoint; avance dentro da feature apenas se a tarefa passou. No gate use forja-dev-verify e pare para revisão.
