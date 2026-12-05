#include <stdio.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
static int G_qtd;
static const int *G_vagas;
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    int i;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    printf(" @vagas=");
    for (i = 0; i < G_qtd; i++) printf(i ? ",%d" : "%d", G_vagas[i]);
    printf("\n");
}
//---MOSTRAR---
#include <stdio.h>

#define FIRST 0
#define BEST  1
#define WORST 2

/* devolve a posição da vaga escolhida em vagas[], ou -1 se nenhuma serve */
int escolheVaga(int vagas[], int qtd, int pedido, int estrategia) {
    int escolhida = -1;
    H(G_vagas = vagas; G_qtd = qtd;)
    for (int i = 0; i < qtd; i++) {
        T("olha", V(i), "tam", vagas[i], V(pedido), V(escolhida), V(estrategia));
        if (vagas[i] < pedido) {
            T("naoCabe", V(i), V(escolhida), V(estrategia));
            continue;                                 /* não cabe: próxima vaga */
        }
        T("cabe", V(i), V(escolhida), V(estrategia));
        if (escolhida == -1) {
            T("primeira", V(i), V(escolhida), V(estrategia));
            escolhida = i;                            /* primeira que cabe */
        } else if (estrategia == BEST && vagas[i] < vagas[escolhida]) {
            T("melhor", V(i), V(escolhida), V(estrategia));
            escolhida = i;                            /* menor que cabe */
        } else if (estrategia == WORST && vagas[i] > vagas[escolhida]) {
            T("pior", V(i), V(escolhida), V(estrategia));
            escolhida = i;                            /* maior que cabe */
        }
        if (estrategia == FIRST) {
            T("para", V(i), V(escolhida), V(estrategia));
            break;                                    /* first-fit para na primeira */
        }
    }
    T("devolve", V(escolhida), V(estrategia));
    return escolhida;
}

int main(void) {
    int vagas[4] = {100, 40, 70, 30};
    int pedido = 35;
    for (int e = FIRST; e <= WORST; e++) {
        H(G_vagas = vagas; G_qtd = 4;)
        T("comeca", V(e), V(pedido));
        int i = escolheVaga(vagas, 4, pedido, e);
        T("resultado", V(e), V(i), "sobra", vagas[i] - pedido, V(pedido));
        printf("estrategia %d: vaga %d, sobra %d\n", e, vagas[i], vagas[i] - pedido);
    }
    return 0;
}
