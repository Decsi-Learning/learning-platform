## Exercícios avaliativos — Registros de tamanho fixo

Resolva os exercícios abaixo e abra o gabarito de cada um para conferir. Eles cobrem todas as páginas deste tópico.

## Exercícios com gabarito

```exercicio
{
  "title": "Exercício 1: calculando a posição",
  "statement": "Um arquivo tem cabeçalho de 32 bytes e registros de 64 bytes. Em que byte do arquivo começam os registros de RRN 0, 7 e 250?",
  "answer": "Use deslocamento = 32 + RRN x 64.\n\nRRN 0: 32 + 0 = 32.\nRRN 7: 32 + 7 x 64 = 32 + 448 = 480.\nRRN 250: 32 + 250 x 64 = 32 + 16000 = 16032."
}
```

```exercicio
{
  "title": "Exercício 2: desperdício de espaço",
  "statement": "Cada registro de um arquivo ocupa 100 bytes, mas em média só 62 bytes têm dados de verdade. O arquivo tem 1 000 000 de registros (ignore o cabeçalho).\n\na) Qual o tamanho do arquivo?\nb) Quantos bytes são fragmentação interna?\nc) Qual a porcentagem de desperdício?",
  "answer": "a) 1 000 000 x 100 = 100 000 000 bytes (cerca de 100 MB).\n\nb) Em cada registro sobram 100 - 62 = 38 bytes. Total: 1 000 000 x 38 = 38 000 000 bytes (cerca de 38 MB).\n\nc) 38 / 100 = 38% do arquivo é espaço não aproveitado."
}
```

```exercicio
{
  "title": "Exercício 3: simulando a pilha de livres",
  "statement": "Um arquivo tem 5 registros (RRN 0 a 4) em uso e topoLivres = -1. Execute em ordem: remover RRN 1, remover RRN 3, remover RRN 0, inserir X, inserir Y, inserir Z.\n\na) Qual a lista de livres depois das três remoções?\nb) Em qual RRN cada registro novo (X, Y, Z) é gravado?\nc) Quanto vale topoLivres no final?",
  "answer": "Depois de remover o 1: topo = 1 (1 -> fim).\nDepois de remover o 3: topo = 3 (3 -> 1 -> fim).\nDepois de remover o 0: topo = 0 (0 -> 3 -> 1 -> fim).\n\na) Lista de livres: 0 -> 3 -> 1 -> fim.\n\nb) X ocupa o topo, RRN 0, e o topo passa a ser 3. Y ocupa o RRN 3, e o topo passa a ser 1. Z ocupa o RRN 1, e o topo passa a ser -1.\n\nc) topoLivres = -1. O arquivo continua com 5 registros, sem crescer, pois todas as inserções reaproveitaram buracos."
}
```

```exercicio
{
  "title": "Exercício 4: por que não apagar de verdade?",
  "statement": "Em um arquivo de registros fixos, outra tabela guarda o RRN de cada aluno para consultas rápidas. Um colega propõe remover um registro do meio do arquivo copiando todos os registros seguintes uma posição para trás. Cite dois problemas dessa ideia.",
  "answer": "1) Custo: se o arquivo tem milhões de registros, é preciso ler e reescrever todos os que vêm depois do removido, o que significa muitos acessos ao disco para apagar um único registro.\n\n2) Referências quebradas: todos os registros seguintes mudam de RRN. A outra tabela passaria a apontar para o registro errado, a menos que fosse toda atualizada também.\n\nCom a remoção lógica e a lista de livres, nenhum RRN muda e a remoção custa só uma escrita no registro e uma no cabeçalho."
}
```

```exercicio
{
  "title": "Exercício 5: o RRN e a busca por nome",
  "statement": "Um arquivo de registros fixos permite buscar um aluno pelo RRN com um único acesso. Isso também vale para buscar um aluno pelo NOME? Explique e diga como seria possível acelerar essa busca.",
  "answer": "Não. O RRN dá a posição do registro, não o nome. Para achar um aluno pelo nome sem ter o RRN, é preciso varrer o arquivo, comparando o nome de cada registro, no pior caso lendo todos os blocos.\n\nPara acelerar, criamos um índice: uma estrutura auxiliar que relaciona cada nome ao RRN do registro (por exemplo, uma árvore B ou uma tabela hash). Consultamos o índice para obter o RRN e então fazemos o acesso direto, que custa um acesso ao arquivo de dados."
}
```

```exercicio
{
  "title": "Exercício 6: registros em blocos",
  "statement": "O registro funcionario tem 68 bytes e os blocos do disco têm 512 bytes (organização não espalhada, arquivo sem cabeçalho).\n\na) Qual o fator de blocagem e quanto sobra em cada bloco?\nb) Em que bloco e em que byte do arquivo começa o registro de RRN 10?\nc) Quantos blocos ocupa um arquivo com 1000 registros?",
  "answer": "a) bfr = piso(512 / 68) = piso(7,53) = 7. Os 7 registros ocupam 476 bytes e sobram 512 - 476 = 36 bytes.\n\nb) Bloco = piso(10 / 7) = 1 (contado de 0). Dentro do bloco, o byte é (10 mod 7) x 68 = 3 x 68 = 204. No arquivo: 1 x 512 + 204 = 716.\n\nc) teto(1000 / 7) = teto(142,86) = 143 blocos."
}
```

```exercicio
{
  "title": "Exercício 7: compactação",
  "statement": "Um arquivo tem 10 registros (RRN 0 a 9). Os registros de RRN 2, 3 e 7 foram removidos. Depois executa-se a compactação por cópia.\n\na) Quantos registros tem o arquivo novo?\nb) Qual o novo RRN do registro que era o de RRN 8? E o do RRN 4?\nc) Quanto vale topoLivres no arquivo novo?\nd) Que problema pode surgir para quem guardou o RRN antigo em outro arquivo?",
  "answer": "a) 10 - 3 = 7 registros.\n\nb) Ficam os registros 0, 1, 4, 5, 6, 8 e 9, que viram 0, 1, 2, 3, 4, 5 e 6. Portanto o RRN 8 vira 5 e o RRN 4 vira 2.\n\nc) topoLivres = -1, pois não há mais registros removidos.\n\nd) O RRN antigo passa a apontar para outro registro (ou para fora do arquivo). Por isso, índices e referências guardadas precisam ser atualizados na compactação."
}
```
