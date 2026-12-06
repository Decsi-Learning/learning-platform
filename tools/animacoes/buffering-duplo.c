#include <stdio.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
static int *G_buffer;
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    printf(" ba=%d bb=%d\n", G_buffer[0], G_buffer[1]);
}
//---MOSTRAR---
#include <stdio.h>

#define BLOCOS 5
#define T_LEITURA 2                /* tempo para o disco entregar um bloco */
#define T_CPU 1                    /* tempo para a CPU processar um bloco */

int main(void) {
    int buffer[2] = {-1, -1};      /* bloco que está em cada buffer (A = 0, B = 1) */
    int tempo = 0;
    H(G_buffer = buffer;)

    T("primeiro", V(tempo));
    buffer[0] = 0;                 /* o primeiro bloco precisa ser lido antes de tudo */
    tempo += T_LEITURA;
    T("pronto", V(tempo));
    for (int i = 0; i < BLOCOS; i++) {
        int outro = 1 - i % 2;     /* o buffer que não está sendo processado */
        int passo = T_CPU;
        T("ciclo", V(i), V(outro), V(tempo));
        if (i + 1 < BLOCOS) {
            T("enche", V(i), V(outro), V(tempo));
            buffer[outro] = i + 1; /* o disco enche o outro buffer... */
            if (T_LEITURA > passo) {
                passo = T_LEITURA; /* ...enquanto a CPU processa o bloco i */
            }
        }
        T("passo", V(i), V(passo), V(tempo));
        tempo += passo;
    }
    T("fim", V(tempo));
    printf("com buffering duplo: %d, sem: %d\n", tempo, BLOCOS * (T_LEITURA + T_CPU));
    printf("no fim: buffer A tem o bloco %d, buffer B tem o bloco %d\n", buffer[0], buffer[1]);
    return 0;
}
