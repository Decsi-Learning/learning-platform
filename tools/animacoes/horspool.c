#include <stdio.h>
#include <string.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
static int *G_d;
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    if (G_d) printf(" da=%d db=%d dc=%d dz=%d", G_d['a'], G_d['b'], G_d['c'], G_d['z']);
    printf("\n");
}
//---MOSTRAR---
#include <stdio.h>
#include <string.h>

/* d[c]: quanto o padrão pode andar quando o último caractere da janela é c */
void horspool(const char *t, const char *p) {
    int n = strlen(t), m = strlen(p);
    int d[256];
    H(G_d = d;)
    for (int c = 0; c < 256; c++) {
        d[c] = m;                                  /* letra que não está no padrão: salta m */
    }
    T("inicia", V(m));
    for (int i = 0; i < m - 1; i++) {
        T("tabela", V(i));
        d[(unsigned char)p[i]] = m - 1 - i;        /* a última posição de cada letra vale */
    }
    T("pronta", V(m));
    int s = 0;
    while (s <= n - m) {
        T("janela", V(s));
        int j = m - 1;
        while (j >= 0 && t[s + j] == p[j]) {       /* compara da direita para a esquerda */
            T("casou", V(s), V(j));
            j--;
        }
        T("parou", V(s), V(j));
        if (j < 0) {
            T("achou", V(s));
            printf("achei em %d\n", s);
        }
        T("salta", V(s), "salto", d[(unsigned char)t[s + m - 1]]);
        s += d[(unsigned char)t[s + m - 1]];       /* olha o fim da janela */
    }
    T("fim", V(s));
}

int main(void) {
    horspool("ababacaba", "abaca");
    return 0;
}
