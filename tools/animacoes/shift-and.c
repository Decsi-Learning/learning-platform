#include <stdio.h>
#include <string.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
static unsigned int *G_mascara;
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    if (G_mascara) printf(" ma=%u mb=%u mc=%u", G_mascara['a'], G_mascara['b'], G_mascara['c']);
    printf("\n");
}
//---MOSTRAR---
#include <stdio.h>
#include <string.h>

/* Bit da esquerda = p[0]. mascara[c]: o bit i vale 1 se p[i] é a letra c. */
void shiftAnd(const char *t, const char *p) {
    int n = strlen(t), m = strlen(p);
    unsigned int mascara[256] = {0};
    H(G_mascara = mascara;)
    T("comeca", V(m));
    for (int i = 0; i < m; i++) {
        T("mascara", V(i));
        mascara[(unsigned char)p[i]] |= 1u << (m - 1 - i);
    }
    unsigned int r = 0;                            /* r: quais prefixos do padrão casam agora */
    T("pronta", V(r));
    for (int j = 0; j < n; j++) {
        T("le", V(j), V(r), "mt", mascara[(unsigned char)t[j]]);
        r = ((r >> 1) | (1u << (m - 1))) & mascara[(unsigned char)t[j]];
        T("novo", V(j), V(r));
        if (r & 1) {
            T("achou", V(j), V(r));
            printf("achei terminando em %d\n", j);
        }
    }
    T("fim", V(r));
}

int main(void) {
    shiftAnd("ababacaba", "abaca");
    return 0;
}
