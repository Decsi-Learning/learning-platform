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

/* Árvore: 1 tem filhos 2 e 3; 2 tem filhos 4 e 5; 3 tem o filho 6. (0 = não tem filho) */
int esq[7] = {0, 2, 4, 6, 0, 0, 0};
int dir[7] = {0, 3, 5, 0, 0, 0, 0};

void largura(int raiz) {
    int fila[8];
    int ini = 0, fim = 0;            /* a fila ocupa fila[ini] até fila[fim - 1] */
    fila[fim++] = raiz;
    T("entra", "v", raiz, V(ini), V(fim));
    while (ini < fim) {
        int v = fila[ini++];         /* desenfileira o primeiro */
        T("sai", "v", v, V(ini), V(fim));
        printf("%d\n", v);
        T("visita", "v", v, V(ini), V(fim));
        if (esq[v]) {
            T("entraE", "v", v, "f", esq[v], V(ini), "fim", fim + 1);
            fila[fim++] = esq[v];    /* enfileira o filho da esquerda */
        }
        if (dir[v]) {
            T("entraD", "v", v, "f", dir[v], V(ini), "fim", fim + 1);
            fila[fim++] = dir[v];    /* enfileira o filho da direita */
        }
        T("fimVolta", "v", v, V(ini), V(fim));
    }
}

int main(void) {
    largura(1);
    return 0;
}
