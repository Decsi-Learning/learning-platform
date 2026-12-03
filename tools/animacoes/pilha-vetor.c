#include <stdio.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    printf("\n");
}
//---MOSTRAR---
#include <stdio.h>

#define MAX 4

typedef struct {
    int dados[MAX];
    int topo;            /* índice do elemento do topo; -1 = pilha vazia */
} Pilha;

void inicia(Pilha *p) {
    T("inicia");
    p->topo = -1;
}

int empilha(Pilha *p, int x) {
    T("testaCheia", V(p->topo), "x", x);
    if (p->topo == MAX - 1) {
        T("cheia", V(p->topo), "x", x);
        return 0;                         /* overflow: não cabe mais */
    }
    T("coloca", V(p->topo), "x", x);
    p->dados[++p->topo] = x;
    T("fimPush", V(p->topo), "x", x, "d0", p->dados[0], "d1", p->dados[1], "d2", p->dados[2], "d3", p->dados[3]);
    return 1;
}

int desempilha(Pilha *p, int *x) {
    T("testaVazia", V(p->topo));
    if (p->topo == -1) return 0;          /* underflow: não há o que remover */
    T("tira", V(p->topo));
    *x = p->dados[p->topo--];
    T("fimPop", V(p->topo), "x", *x);
    return 1;
}

int main(void) {
    Pilha p;
    int x;
    inicia(&p);
    empilha(&p, 10);
    empilha(&p, 20);
    empilha(&p, 30);
    desempilha(&p, &x);
    printf("saiu %d\n", x);
    empilha(&p, 40);
    empilha(&p, 50);
    if (!empilha(&p, 60)) printf("pilha cheia\n");
    return 0;
}
