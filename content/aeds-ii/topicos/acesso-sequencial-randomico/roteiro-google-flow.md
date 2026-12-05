# Acesso Sequencial e Randômico · Roteiro para o Google Flow

No Google Flow, use @Rafa IA no modo Ingredients. Gere cada clipe em **9:16 (vertical) e 360p**. Confira o enquadramento e a fala. Ao exportar o MP4, escolha **720p** e mantenha **9:16**. Salve cada arquivo separadamente na pasta `videos/` com o nome indicado acima do prompt.

**Slide 1: "Como navegar nos bytes de um arquivo"** (duração 14 s)

Clipe 1 de 1 · 14 s · `s01-c1.mp4` · destino: `videos/s01-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, warm smile, welcoming. He says in a warm, unhurried voice: "Depois de gravar registros em disco, como o programa chega ao dado certo sem desperdiçar leituras? Vamos comparar dois caminhos de navegação: passo a passo ou por salto direto." No background music. No on-screen text.
```

**Slide 2: "Em disco, cada bloco lido custa caro"** (duração 14 s)

Clipe 1 de 1 · 14 s · `s02-c1.mp4` · destino: `videos/s02-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, calm and explanatory, small natural head movements. He says in a warm, unhurried voice: "Na memória principal, medimos comparações. Em disco, cada operação traz um bloco inteiro, com custo físico alto. Por isso, o jeito como você percorre o arquivo muda todo o desempenho." No background music. No on-screen text.
```

**Slide 3: "O cursor marca o próximo byte"** (duração 14 s)

Clipe 1 de 1 · 14 s · `s03-c1.mp4` · destino: `videos/s03-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "Sempre que você lê ou grava uma quantidade de bytes, esse cursor avança na mesma medida. No acesso sequencial ele só anda para a frente. No randômico, você salta para qualquer byte." No background music. No on-screen text.
```

**Slide 4: "Acesso sequencial lê um após o outro"** (duração 13 s)

Clipe 1 de 1 · 13 s · `s04-c1.mp4` · destino: `videos/s04-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, calm and explanatory, small natural head movements. He says in a warm, unhurried voice: "Como a leitura segue a ordem dos registros, o programa sempre sabe onde um termina e o próximo começa. Por isso o acesso sequencial aceita bem registros de tamanho variável." No background music. No on-screen text.
```

**Slide 5: "Indicador de tamanho evita ambiguidade"** (duração 13 s)

Clipe 1 de 1 · 13 s · `s05-c1.mp4` · destino: `videos/s05-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "Olhe o número antes de cada registro. Ele diz ao programa quantos bytes puxar em seguida. Mesmo com nomes curtos e longos misturados, o cursor nunca se perde na varredura." No background music. No on-screen text.
```

**Slide 6: "Custos em blocos no acesso sequencial"** (duração 26 s)

Clipe 1 de 2 · 13 s · `s06-c1.mp4` · destino: `videos/s06-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "Para varrer tudo ou buscar uma chave, você percorre os blocos em sequência. Mesmo ordenado, o arquivo sequencial não salta blocos, então o pior caso continua em ó de bê." No background music. No on-screen text.
```

Clipe 2 de 2 · 13 s · `s06-c2.mp4` · destino: `videos/s06-c2.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, serious, careful tone, leans slightly toward the camera. He says in a warm, unhurried voice: "Gravar no final custa ó de um. Mas inserir no meio ou apagar um registro variável muda os deslocamentos seguintes. Você acaba precisando reescrever o arquivo inteiro." No background music. No on-screen text.
```

**Slide 7: "Acesso randômico salta por tamanho fixo"** (duração 14 s)

Clipe 1 de 1 · 14 s · `s07-c1.mp4` · destino: `videos/s07-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, calm and explanatory, small natural head movements. He says in a warm, unhurried voice: "Para pular direto ao registro desejado, você precisa saber em qual byte ele começa. Quando todos têm o mesmo tamanho, basta multiplicar o érre érre ene pelo tamanho do registro." No background music. No on-screen text.
```

**Slide 8: "Cálculo direto com cabeçalho e RRN"** (duração 14 s)

Clipe 1 de 1 · 14 s · `s08-c1.mp4` · destino: `videos/s08-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "Veja o exemplo. O cabeçalho ocupa dezesseis bytes. Cada aluno ocupa cinquenta e dois. Para ler o registro dois, multiplique dois por cinquenta e dois e some dezesseis: cento e vinte." No background music. No on-screen text.
```

**Slide 9: "Primitivas para mover o cursor em C"** (duração 14 s)

Clipe 1 de 1 · 14 s · `s09-c1.mp4` · destino: `videos/s09-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, calm and explanatory, small natural head movements. He says in a warm, unhurried voice: "Em cê, efesique move o cursor a partir do início, do ponto atual ou do fim. Vá ao fim e chame efetél para ver o total de bytes. Dividindo pelo registro, você conta tudo em ó de um." No background music. No on-screen text.
```

**Slide 10: "Defina a struct e use sizeof"** (duração 13 s)

Clipe 1 de 1 · 13 s · `s10-c1.mp4` · destino: `videos/s10-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "O campo ativo serve como lápide: um vale ativo e zero vale removido. Ao calcular deslocamentos, use sempre saizeof, pois o compilador pode inserir bytes de alinhamento." No background music. No on-screen text.
```

**Slide 11: "Varredura sequencial avança o cursor sozinha"** (duração 13 s)

Clipe 1 de 1 · 13 s · `s11-c1.mp4` · destino: `videos/s11-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "Começamos com riuaind para garantir o cursor no byte zero. A cada chamada bem-sucedida, eferid carrega um aluno e já deixa o ponteiro pronto para o registro seguinte." No background music. No on-screen text.
```

**Slide 12: "Atualizar no lugar exige voltar o cursor"** (duração 25 s)

Clipe 1 de 2 · 12 s · `s12-c1.mp4` · destino: `videos/s12-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "Calculamos o deslocamento uma vez e saltamos direto para o registro. Depois de ler os dados com eferid, alteramos a nota na memória antes de gravar de volta." No background music. No on-screen text.
```

Clipe 2 de 2 · 13 s · `s12-c2.mp4` · destino: `videos/s12-c2.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, serious, careful tone, leans slightly toward the camera. He says in a warm, unhurried voice: "Cuidado clássico de prova! Eferid já avançou o cursor para o aluno seguinte. Sem esse efesique antes de eferáit, você sobrescreveria o próximo registro por engano." No background music. No on-screen text.
```

**Slide 13: "Pesquisa binária direto no arquivo ordenado"** (duração 25 s)

Clipe 1 de 2 · 13 s · `s13-c1.mp4` · destino: `videos/s13-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "Se o arquivo está ordenado por matrícula, cada passo calcula o meio e salta direto com efesique. Lemos apenas UM registro por iteração e descartamos metade do intervalo." No background music. No on-screen text.
```

Clipe 2 de 2 · 12 s · `s13-c2.mp4` · destino: `videos/s13-c2.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, slow nod on the key word. He says in a warm, unhurried voice: "Em um milhão de alunos, a busca binária em disco faz no máximo vinte leituras. No acesso sequencial, esse mesmo cenário poderia exigir todo o arquivo." No background music. No on-screen text.
```

**Slide 14: "Sequencial versus randômico em operações chave"** (duração 22 s)

Clipe 1 de 2 · 11 s · `s14-c1.mp4` · destino: `videos/s14-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, glances briefly to the side as if looking at the slide. He says in a warm, unhurried voice: "Para acessar um registro específico ou atualizar no lugar, o acesso randômico custa ó de um. Na busca ordenada, cai para ó de log de ene." No background music. No on-screen text.
```

Clipe 2 de 2 · 11 s · `s14-c2.mp4` · destino: `videos/s14-c2.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, slow nod on the key word. He says in a warm, unhurried voice: "Já para varrer todos os dados, o acesso sequencial lê blocos contíguos uma única vez. Assim, ele aproveita a leitura antecipada do sistema." No background music. No on-screen text.
```

**Slide 15: "Quando escolher cada padrão na prática"** (duração 12 s)

Clipe 1 de 1 · 12 s · `s15-c1.mp4` · destino: `videos/s15-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, serious, careful tone, leans slightly toward the camera. He says in a warm, unhurried voice: "Acesso randômico NÃO é sempre mais rápido. Para gerar um relatório completo, ler em sequência aproveita cada bloco carregado. Você evita saltos caros no disco." No background music. No on-screen text.
```

**Slide 16: "Teste sua leitura da atualização no lugar"** (duração 26 s)

Clipe 1 de 2 · 13 s · `s16-c1.mp4` · destino: `videos/s16-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, looks expectantly at the camera, encouraging smile. He says in a warm, unhurried voice: "Você chamou eferid para ler o aluno e logo depois chamou eferáit sem reposicionar o cursor. O que acontece no arquivo? Pense no movimento do ponteiro e escolha uma opção." No background music. No on-screen text.
```

Clipe 2 de 2 · 13 s · `s16-c2.mp4` · destino: `videos/s16-c2.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, slow nod on the key word. He says in a warm, unhurried voice: "A segunda opção está correta. Toda leitura com eferid avança o cursor pelo tamanho do registro. Sem voltar ao deslocamento original, você grava por cima do próximo aluno." No background music. No on-screen text.
```

**Slide 17: "Três regras para escolher o acesso"** (duração 14 s)

Clipe 1 de 1 · 14 s · `s17-c1.mp4` · destino: `videos/s17-c1.mp4`

```text
@Rafa IA, medium close-up, centered, plain white background, static camera, soft studio light. He looks at the camera like a friendly professor, satisfied smile, confident tone. He says in a warm, unhurried voice: "Para fechar, lembre de três ideias. O cursor conta bytes e avança em toda leitura. Tamanho fixo libera o acesso direto por érre érre ene. E varreduras completas preferem sequência." No background music. No on-screen text.
```
