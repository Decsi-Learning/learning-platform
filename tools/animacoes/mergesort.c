#include <stdio.h>
#include <stdarg.h>

/* ---- Rastreador (as linhas T(...) NÃO aparecem na aula; ver gerar.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
extern int v[8];
extern int aux[8];
static void trace(const char *tag, ...) {
    va_list ap; const char *nome; int k;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    printf(" | v:");   for (k = 0; k < 8; k++) printf(" %d", v[k]);
    printf(" | aux:"); for (k = 0; k < 8; k++) printf(" %d", aux[k]);
    printf("\n");
}
/* ---- Fim do rastreador ---- */

//---MOSTRAR---
#include <stdio.h>

int v[8] = {7, 4, 2, 1, 8, 3, 6, 5};
int aux[8];

void intercala(int ini, int meio, int fim) {
    int i = ini, j = meio, k = ini;
    T("i_ini", V(ini), V(meio), V(fim), V(i), V(j), V(k));
    while (i < meio && j < fim) {
        T("cmp", V(ini), V(meio), V(fim), V(i), V(j), V(k));
        if (v[i] <= v[j]) {
            T("esq", V(ini), V(meio), V(fim), V(i), V(j), V(k));
            aux[k++] = v[i++];
        } else {
            T("dir", V(ini), V(meio), V(fim), V(i), V(j), V(k));
            aux[k++] = v[j++];
        }
    }
    while (i < meio) {
        T("sobraE", V(ini), V(meio), V(fim), V(i), V(j), V(k));
        aux[k++] = v[i++];
    }
    while (j < fim) {
        T("sobraD", V(ini), V(meio), V(fim), V(i), V(j), V(k));
        aux[k++] = v[j++];
    }
    T("volta", V(ini), V(meio), V(fim), V(i), V(j), V(k));
    for (k = ini; k < fim; k++)
        v[k] = aux[k];
}

void mergeSort(int ini, int fim) {
    T("entra", V(ini), V(fim));
    if (fim - ini <= 1) {
        T("base", V(ini), V(fim));
        return;
    }
    T("meio", V(ini), V(fim), "meio", (ini + fim) / 2);
    int meio = (ini + fim) / 2;
    T("chamaE", V(ini), V(fim), V(meio));
    mergeSort(ini, meio);
    T("chamaD", V(ini), V(fim), V(meio));
    mergeSort(meio, fim);
    T("chamaI", V(ini), V(fim), V(meio));
    intercala(ini, meio, fim);
    T("fim", V(ini), V(fim), V(meio));
}

int main(void) {
    T("main");
    mergeSort(0, 8);
    T("imprime");
    for (int k = 0; k < 8; k++)
        printf("%d ", v[k]);
    return 0;
}
