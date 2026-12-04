#include <stdio.h>
#include <string.h>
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
#include <string.h>

/* Procura o padrão p no texto t, testando todos os alinhamentos s */
void forcaBruta(const char *t, const char *p) {
    int n = strlen(t), m = strlen(p);
    T("comeca", V(n), V(m));
    for (int s = 0; s <= n - m; s++) {
        T("alinha", V(s));
        int j = 0;
        while (j < m && t[s + j] == p[j]) {
            T("casou", V(s), V(j));
            j++;
        }
        T("parou", V(s), V(j), V(m));
        if (j == m) {
            T("achou", V(s));
            printf("achei em %d\n", s);
        }
    }
    T("fim");
}

int main(void) {
    forcaBruta("ababacaba", "abaca");
    return 0;
}
