#include <stdio.h>
#include <string.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define ARR(n, p, c) "@" n, (int *)(p), (int)(c)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    int j;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) {
        if (nome[0] == '@') {
            int *p = va_arg(ap, int *);
            int c = va_arg(ap, int);
            printf(" %s=", nome);
            for (j = 0; j < c; j++) printf(j ? ",%d" : "%d", p[j]);
        } else {
            printf(" %s=%d", nome, va_arg(ap, int));
        }
    }
    va_end(ap);
    printf("\n");
}
//---MOSTRAR---
#include <stdio.h>
#include <string.h>

/* pi[i]: tamanho do maior prefixo de p[0..i] que também é sufixo dele (sem ser ele inteiro) */
void calculaPi(const char *p, int m, int pi[]) {
    pi[0] = 0;
    int k = 0;
    T("pi_ini", ARR("pi", pi, 1));
    for (int i = 1; i < m; i++) {
        T("pi_olha", V(i), V(k), ARR("pi", pi, i));
        while (k > 0 && p[k] != p[i]) {
            T("pi_volta", V(i), V(k), "novo", pi[k - 1], ARR("pi", pi, i));
            k = pi[k - 1];
        }
        if (p[k] == p[i]) {
            T("pi_casa", V(i), V(k), ARR("pi", pi, i));
            k++;
        }
        T("pi_grava", V(i), V(k), ARR("pi", pi, i));
        pi[i] = k;
    }
    T("pi_pronto", ARR("pi", pi, m));
}

void kmp(const char *t, const char *p) {
    int n = strlen(t), m = strlen(p);
    int pi[32];
    calculaPi(p, m, pi);
    int q = 0;                                     /* quantos caracteres do padrão já casaram */
    for (int i = 0; i < n; i++) {
        T("le", V(i), V(q), ARR("pi", pi, m));
        while (q > 0 && p[q] != t[i]) {
            T("volta", V(i), V(q), "novo", pi[q - 1], ARR("pi", pi, m));
            q = pi[q - 1];
        }
        if (p[q] == t[i]) {
            T("casa", V(i), V(q), ARR("pi", pi, m));
            q++;
        }
        if (q == m) {
            T("achou", V(i), V(q), ARR("pi", pi, m));
            printf("achei em %d\n", i - m + 1);
            q = pi[q - 1];
        }
    }
    T("fim", V(q), ARR("pi", pi, m));
}

int main(void) {
    kmp("ababacaba", "abaca");
    return 0;
}
