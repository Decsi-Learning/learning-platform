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
    int inicio;          /* índice do primeiro elemento da fila (a frente) */
    int n;               /* quantos elementos a fila tem agora */
} Fila;

void inicia(Fila *f) {
    T("inicia");
    f->inicio = 0;
    f->n = 0;
}

int enfileira(Fila *f, int x) {
    T("testaCheia", V(f->inicio), V(f->n), "x", x);
    if (f->n == MAX) {
        T("cheia", V(f->inicio), V(f->n), "x", x);
        return 0;                                  /* overflow: não cabe mais */
    }
    T("coloca", V(f->inicio), V(f->n), "x", x, "pos", (f->inicio + f->n) % MAX);
    f->dados[(f->inicio + f->n) % MAX] = x;       /* logo depois do último */
    f->n++;
    T("fimEnq", V(f->inicio), V(f->n), "x", x);
    return 1;
}

int desenfileira(Fila *f, int *x) {
    T("testaVazia", V(f->inicio), V(f->n));
    if (f->n == 0) return 0;                       /* underflow: não há o que remover */
    T("tira", V(f->inicio), V(f->n));
    *x = f->dados[f->inicio];
    f->inicio = (f->inicio + 1) % MAX;             /* a frente avança e dá a volta */
    f->n--;
    T("fimDeq", V(f->inicio), V(f->n), "x", *x);
    return 1;
}

int main(void) {
    Fila f;
    int x;
    inicia(&f);
    enfileira(&f, 10);
    enfileira(&f, 20);
    enfileira(&f, 30);
    desenfileira(&f, &x);
    printf("saiu %d\n", x);
    enfileira(&f, 40);
    enfileira(&f, 50);
    if (!enfileira(&f, 60)) printf("fila cheia\n");
    return 0;
}
