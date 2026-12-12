# Pilotos e avaliação

1. **Greenfield pequeno:** fixture de API ou CLI com uma feature, perfil Lite. Verificar experiência mínima, ausência de boilerplate excessivo e validação.
2. **Saldo em Dia:** monorepo pessoal com NestJS/Fastify, Next.js e stack escolhida pelo projeto. Usar cópia/branch autorizada; importar documentação existente, selecionar uma feature de contas mensais, criar rastreabilidade e verificar retomada. Não impor banco ou alterar projeto sem autorização.
3. **Legado:** fixture representativa de Node/Express ou Vue; `init` deve preservar código, Git e configuração preexistente. Executar bugfix com teste regressivo.

Coletar tempo de setup, conclusão de tarefas, taxa de aprovação, falhas de gates, retrabalho, qualidade das especificações, contexto estimado/medido e incidentes. Critério de MVP: completar ciclo em pelo menos dois pilotos, sem perda de arquivos, sem segredo observado em logs/contexto de testes e com gates verificáveis. Se Codex Desktop não estiver disponível no CI, validar manualmente e registrar versão, procedimento e resultado; não declarar compatibilidade não testada.
