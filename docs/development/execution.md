# Protocolo de execução e bootstrap

Antes de F007, a validação e a aprovação são registros manuais, não segurança imposta pela CLI. Registre o ator, autorização explícita, escopo, UTC e digest/revisão dos documentos; se Git não estiver pronto use hashes dos arquivos. Não invente aprovação a partir deste pacote. Mudança de requisito, constituição, plano ou DAG exige revisão da aprovação afetada. Estados de tarefa e evidências não fazem parte do digest da definição. Não prometa enforcement de sandbox por Markdown.

IDs: feature F001; tarefa local T001; referência global F001:T001. O backlog anterior F001-T01 corresponde a F001:T001. Requisitos e critérios são locais (REQ-001/AC-001); IDs não se renumeram. `tasks.yaml` é canônico. Cada `tasks.md` é apenas a projeção inicial, regenerada após mudanças. A F004 automatizará isso. Antes disso, atualizar ambos na mesma revisão, nunca interpretar checkbox como prova de execução.

Para cada tarefa: verificar dependências e aprovação; registrar baseline; editar somente paths autorizados; executar checks reais; registrar evidência com ID, comando, exit code, tempo quando disponível, escopo e hash/revisão; atualizar YAML e projeção; checkpoint. Se não houver gate disponível, registrar pendência em vez de inventar comando. O gate de feature exige todos os critérios obrigatórios e revisão. CI planejado não é CI executado. Não avançar automaticamente.

Inicialização das 12 features: todos os specs/plan são propostas, todos os YAML estão pendentes. Refinar somente a feature ativa. Dependências entre features no índice; dependências de tarefas inicialmente conservadoras e sequenciais, podem ser refinadas com autorização. Paths nos YAML são limites preliminares para a revisão, não permissões concedidas.
