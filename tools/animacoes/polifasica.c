#include <stdio.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
//---MOSTRAR---
#include <stdio.h>

#define MAX 16

int run[3][MAX];   /* run[f][i]: tamanho da i-ésima run do arquivo f (em runs iniciais) */
int qtd[3];        /* quantas runs cada arquivo tem agora */
//---OCULTO---
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    int f, i;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    for (f = 0; f < 3; f++) {
        printf(" @f%d=", f);
        for (i = 0; i < qtd[f]; i++) printf(i ? ",%d" : "%d", run[f][i]);
    }
    printf("\n");
}
//---FIM-OCULTO---

/* junta a última run de a com a última run de b em uma run maior, gravada em saida */
void fundeUma(int a, int b, int saida) {
    T("funde", V(a), V(b), V(saida));
    int tamanho = run[a][qtd[a] - 1] + run[b][qtd[b] - 1];
    qtd[a]--;
    qtd[b]--;
    T("poe", V(a), V(b), V(saida), V(tamanho));
    run[saida][qtd[saida]++] = tamanho;
}

int main(void) {
    int saida = 2, fase = 0;                       /* o arquivo 2 começa vazio e é a saída */
    for (int i = 0; i < 5; i++) run[0][qtd[0]++] = 1;   /* distribuição de Fibonacci: 5 runs... */
    for (int i = 0; i < 3; i++) run[1][qtd[1]++] = 1;   /* ...e 3 runs */
    T("dist");
    while (qtd[0] + qtd[1] + qtd[2] > 1) {         /* ainda há mais de uma run no total */
        int a = (saida + 1) % 3, b = (saida + 2) % 3;
        int vezes = qtd[a] < qtd[b] ? qtd[a] : qtd[b];   /* até o menor arquivo esvaziar */
        fase++;
        T("fase", V(a), V(b), V(saida), V(vezes), V(fase));
        for (int i = 0; i < vezes; i++)
            fundeUma(a, b, saida);
        T("esvazia", V(a), V(b), V(saida), V(fase));
        saida = qtd[a] == 0 ? a : b;               /* quem esvaziou vira a próxima saída */
    }
    T("fim", V(fase));
    printf("fases: %d\n", fase);
    return 0;
}
