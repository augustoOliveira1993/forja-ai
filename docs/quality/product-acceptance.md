# Aceitação do produto

- AC-P01: novo projeto é inicializado com comando único e nenhum arquivo de fonte é modificado.
- AC-P02: reexecutar init e update preserva alteração humana; dry-run não escreve.
- AC-P03: Codex detecta skills instaladas no escopo escolhido em ambiente validado; adapter manual funciona sem IA instalada.
- AC-P04: spec com IDs duplicados ou AC faltante falha; DAG cíclico não gera tarefa elegível.
- AC-P05: editar requisito aprovado invalida aprovação; tarefa não inicia sem dependências.
- AC-P06: tarefa não finaliza sem evidência obrigatória válida; mudança posterior invalida evidência relevante.
- AC-P07: interrupção entre operações de escrita é recuperável; resume não descarta trabalho existente.
- AC-P08: arquivos excluídos e paths fora da raiz não entram no bundle; regras obrigatórias não são truncadas.
- AC-P09: MCP e dashboard, quando disponíveis, respeitam guardas canônicas e retornam erros verificáveis.
- AC-P10: instalação limpa, migração, pacote e documentação são reproduzíveis nos três SOs.
