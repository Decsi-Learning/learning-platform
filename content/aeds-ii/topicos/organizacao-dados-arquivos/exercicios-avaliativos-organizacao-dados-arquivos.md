## Exercícios avaliativos — Organização de dados em arquivos

Resolva os exercícios abaixo e abra o gabarito de cada um para conferir. Eles cobrem todas as páginas deste tópico.

## Exercícios com gabarito

```exercicio
{
  "title": "Exercício 1: campo, registro e arquivo",
  "statement": "Uma biblioteca guarda, para cada livro, o código, o título, o autor e o ano. Todos os livros ficam juntos em um único arquivo no disco.\n\na) O que é campo, o que é registro e o que é arquivo nesse sistema?\nb) Qual campo seria uma boa chave? Por quê?",
  "answer": "a) Campos: código, título, autor e ano. Registro: o conjunto dos quatro campos de UM livro. Arquivo: o conjunto de todos os registros de livros guardado no disco.\n\nb) O código. Uma chave deve identificar o registro de forma única. O título e o autor podem se repetir (dois livros com o mesmo título, um autor com vários livros), mas o código é distinto para cada livro."
}
```

```exercicio
{
  "title": "Exercício 2: contando acessos",
  "statement": "Um arquivo tem 2000 registros e cada bloco do disco comporta 8 registros. Uma busca sequencial lê um bloco por acesso.\n\na) Quantos blocos o arquivo ocupa?\nb) No pior caso, quantos acessos uma busca sequencial faz?\nc) Se o registro procurado existe e qualquer posição é igualmente provável, quantos acessos fazemos em média?",
  "answer": "a) 2000 / 8 = 250 blocos.\n\nb) No pior caso o registro está no último bloco (ou não existe): 250 acessos.\n\nc) Em média, o registro está no meio do arquivo: cerca de 250 / 2 = 125 acessos (a conta exata, (250 + 1) / 2, dá 125,5)."
}
```

```exercicio
{
  "title": "Exercício 3: texto ou binário",
  "statement": "O número inteiro 123456789 precisa ser guardado em um arquivo. Quantos bytes ele ocupa se o arquivo for de texto (um caractere ASCII por dígito)? E se for binário, usando um inteiro de 4 bytes? Qual formato você escolheria para um arquivo de 10 milhões de registros acessados diretamente pela posição? Justifique.",
  "answer": "Em texto: 9 dígitos, 1 byte cada, ou seja, 9 bytes. Em binário: 4 bytes (123456789 cabe em um inteiro de 32 bits, cujo máximo é 2147483647).\n\nPara 10 milhões de registros com acesso direto, o binário é mais adequado: o arquivo fica menor e, com campos de tamanho fixo, todos os registros têm o mesmo tamanho. Assim dá para calcular a posição de qualquer registro. Em texto, o número de dígitos varia e a conta de posição deixa de funcionar."
}
```

```exercicio
{
  "title": "Exercício 4: para que serve o cabeçalho",
  "statement": "Um arquivo binário guarda registros de 100 bytes e o cabeçalho informa o tamanho do registro e a quantidade de registros. Um programa novo precisa ler esse arquivo, mas não tem acesso à documentação.\n\na) O que ele consegue descobrir lendo só o cabeçalho?\nb) O que pode dar errado se o cabeçalho for apagado?",
  "answer": "a) Pelo tamanho do registro (100 bytes) ele sabe de quanto em quanto avançar no arquivo, e pela quantidade de registros sabe quando parar de ler, sem tentar interpretar bytes que não são registros.\n\nb) Sem o cabeçalho, o programa não sabe onde os registros começam, qual o tamanho de cada um nem quantos existem. Se ele supuser um tamanho errado, vai cortar os registros no lugar errado e misturar campos de registros diferentes, produzindo dados sem sentido."
}
```

```exercicio
{
  "title": "Exercício 5: escolhendo a organização",
  "statement": "Para cada situação, diga qual organização (sequencial, indexada ou hash) parece mais adequada e por quê:\n\na) Um relatório que lê TODOS os registros de vendas do mês, uma vez, na ordem em que foram feitas.\nb) Um sistema que consulta o cadastro de clientes por CPF milhares de vezes por dia.",
  "answer": "a) Sequencial. Como todos os registros serão lidos de qualquer jeito, percorrer em ordem aproveita bem os blocos (lemos cada bloco uma só vez) e não exige nenhuma estrutura extra.\n\nb) Indexada ou hash. Cada consulta busca um único registro pela chave. Percorrer o arquivo inteiro a cada consulta seria muito caro; com um índice (árvore B, por exemplo) ou uma função hash chegamos ao registro com poucos acessos, muitas vezes apenas um."
}
```

```exercicio
{
  "title": "Exercício 6: fator de blocagem",
  "statement": "Os blocos do disco têm 1024 bytes e os registros do arquivo têm 100 bytes (organização não espalhada).\n\na) Qual o fator de blocagem?\nb) Quantos bytes sobram em cada bloco?\nc) Quantos blocos ocupa um arquivo com 50 000 registros?",
  "answer": "a) bfr = piso(1024 / 100) = piso(10,24) = 10 registros por bloco.\n\nb) Sobra = 1024 - 10 x 100 = 24 bytes por bloco.\n\nc) 50 000 / 10 = 5000 blocos."
}
```

```exercicio
{
  "title": "Exercício 7: espalhada ou não espalhada",
  "statement": "Os blocos têm 1000 bytes e os registros têm 300 bytes. O arquivo tem 1000 registros.\n\na) Qual o fator de blocagem e quanto sobra por bloco na organização não espalhada?\nb) Quantos blocos o arquivo ocupa nessa organização?\nc) Quantos blocos ocupa na organização espalhada (ignore os ponteiros)?\nd) Cite uma desvantagem da organização espalhada.",
  "answer": "a) bfr = piso(1000 / 300) = 3 registros por bloco. Sobram 1000 - 3 x 300 = 100 bytes por bloco.\n\nb) teto(1000 / 3) = 334 blocos.\n\nc) O arquivo tem 1000 x 300 = 300 000 bytes, que preenchem teto(300 000 / 1000) = 300 blocos.\n\nd) Um registro pode ficar dividido entre dois blocos, e então lê-lo exige dois acessos. A conta da posição do registro também fica mais trabalhosa, e é preciso guardar ponteiros para o resto do registro."
}
```

```exercicio
{
  "title": "Exercício 8: chaves",
  "statement": "Um arquivo de alunos tem os campos matrícula, CPF, nome, curso e cidade.\n\na) Quais campos servem como chave primária? Quais servem melhor como chave secundária?\nb) Se a regra da forma canônica é 'letras maiúsculas', qual a forma canônica de 'ana souza'? Por que isso é necessário?\nc) Para listar todos os alunos do curso 'Sistemas', a busca sequencial é razoável? Justifique.",
  "answer": "a) Primárias: matrícula e CPF, pois cada um identifica um único aluno. Secundárias: nome, curso e cidade, que podem se repetir e servem para buscar vários registros de uma vez.\n\nb) 'ANA SOUZA'. A chave deve ser convertida para essa forma antes da pesquisa, e o arquivo também precisa guardá-la assim. Sem isso, 'ana souza' e 'ANA SOUZA' seriam tratadas como chaves diferentes e a pesquisa falharia.\n\nc) Sim, é razoável se o arquivo for pequeno ou se a consulta for rara. Como 'curso' é uma chave secundária com muitos registros esperados, de qualquer forma teremos de olhar todos os alunos, então a busca sequencial não perde muito. Em um arquivo grande e consultado com frequência, um índice seria melhor."
}
```

```exercicio
{
  "title": "Exercício 9: escolhendo a técnica",
  "statement": "Indique o método de organização mais adequado em cada caso:\n\na) Os registros têm campos opcionais e queremos que o próprio arquivo diga o que cada campo é.\nb) Todo registro tem exatamente 3 campos de texto de tamanho variável.\nc) Precisamos pular direto para o k-ésimo registro de um arquivo de registros de tamanhos diferentes.",
  "answer": "a) Campos no formato keyword=value (nome=valor). Cada campo informa o próprio significado e dá para perceber campos que faltam. O custo é o espaço extra dos nomes.\n\nb) Registros com número fixo de campos, com delimitadores entre os campos. Ao ler o terceiro campo, sabemos que o registro acabou.\n\nc) Um índice com o byte offset de cada registro. Como os tamanhos variam, não há fórmula com RRN: o índice diz em que byte cada registro começa, e vamos direto a ele."
}
```
