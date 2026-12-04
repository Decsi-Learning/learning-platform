# Slides — Registros de tamanho fixo

Esta apresentação reúne os conteúdos estudados neste tópico.

## Slides

Use os botões ou as setas do teclado para passar os slides.

```slides
{
  "slides": [
    { "title": "Registros de tamanho fixo", "bullets": ["Todos os registros têm o mesmo número de bytes.", "Todos os campos também têm tamanho fixo.", "Campos curtos são preenchidos com espaços ou zeros."] },
    { "title": "RRN: posição do registro", "bullets": ["RRN = Relative Record Number.", "Conta a partir de zero.", "Primeiro registro = RRN 0."] },
    { "title": "Calculando a posição", "bullets": ["deslocamento = cabeçalho + RRN x tamanho do registro.", "Exemplo: 16 + 3 x 40 = 136.", "Um único seek leva ao registro."] },
    { "title": "Fragmentação interna", "bullets": ["Espaço reservado e não usado dentro do registro.", "Exemplo: 100 bytes por registro, 62 usados.", "38% do arquivo é desperdício."] },
    { "title": "Inserir", "bullets": ["Sem buracos: grava no fim do arquivo.", "Com buracos: reaproveita o primeiro livre."] },
    { "title": "Remover", "bullets": ["Remoção lógica: marca o registro com '*'.", "Mover os registros mudaria os RRNs e custaria caro.", "O buraco entra em uma lista de livres."] },
    { "title": "Lista de livres = pilha", "bullets": ["O cabeçalho guarda o topo (ou -1).", "Cada livre guarda o RRN do próximo livre.", "Último removido, primeiro reaproveitado (LIFO)."] },
    { "title": "Registro fixo em C", "bullets": ["Costuma ser uma struct.", "sizeof pode ser maior que a soma dos campos (preenchimento).", "Campo opcional: valor especial NULL.", "O tamanho no arquivo é o sizeof."] },
    { "title": "Ponteiros = RRNs", "bullets": ["O topo da pilha fica no cabeçalho (-1 se vazia).", "'Próximo livre' é um RRN, não um endereço de memória.", "Rotina: devolve o RRN livre ou o do fim do arquivo."] },
    { "title": "Compactação", "bullets": ["Recupera de uma vez o espaço de todos os removidos.", "Mais simples: copiar o arquivo pulando os removidos.", "No próprio arquivo: mais complicado e lento.", "Os RRNs mudam!"] },
    { "title": "Blocagem com registros fixos", "bullets": ["bfr = piso(B / R); sobra B - bfr x R.", "Não espalhada: o registro não cruza blocos.", "RRN r: bloco piso(r / bfr), byte (r mod bfr) x R no bloco."] },
    { "title": "Vantagens e limites", "bullets": ["+ Acesso direto rápido e código simples.", "- Desperdício de espaço.", "- Pesquisar por outros campos ainda precisa de índice."] }
  ]
}
```

## Vídeo explicativo

```video
{ "title": "Registros de tamanho fixo", "url": null }
```

## Conteúdos abordados

- Campos fixos, RRN e fragmentação interna
- Inserção, remoção e compactação

## Referências

- FOLK, M. J.; ZOELLICK, B. *File Structures: An Object-Oriented Approach with C++*, 3ª ed., Addison-Wesley. Assuntos: gerenciamento de arquivos de registros, registros de tamanho fixo, remoção e reaproveitamento de espaço com lista de registros disponíveis.
- THARP, A. L. *File Organization and Processing*, Wiley. Assuntos: organização de arquivos de registros e acesso direto.
- ALEXANDRE, R. F. Slides da aula "Manipulação de arquivos de registros" (Estrutura de Dados II), UFOP.

> Os livros foram citados por assunto, e não por número de página, porque a paginação muda entre edições. Confira os capítulos na sua edição.
