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

#define MAX 4   /* capacidade da pilha (pequena para a animação mostrar o overflow) */

/* Confere se os parênteses, colchetes e chaves da expressão estão bem aninhados. */
int balanceada(const char *expr) {
    char pilha[MAX];
    int topo = -1;
    for (int i = 0; expr[i] != '\0'; i++) {
        char c = expr[i];
        T("le", "i", i, "c", c, V(topo));
        if (c == '(' || c == '[' || c == '{') {
            if (topo == MAX - 1) {
                T("cheia", "i", i, "c", c, V(topo));
                return 0;                           /* pilha cheia: não cabe mais um símbolo aberto */
            }
            T("abre", "i", i, "c", c, V(topo));
            pilha[++topo] = c;                      /* abriu: empilha */
        } else if (c == ')' || c == ']' || c == '}') {
            if (topo == -1) {
                T("semAbertura", "i", i, "c", c, V(topo));
                return 0;                           /* fechou sem ter aberto */
            }
            char a = pilha[topo--];                 /* fechou: desempilha o último que abriu */
            T("fecha", "i", i, "c", c, "a", a, V(topo));
            if ((c == ')' && a != '(') || (c == ']' && a != '[') || (c == '}' && a != '{')) {
                T("erra", "i", i, "c", c, "a", a, V(topo));
                return 0;                           /* tipos diferentes */
            }
        }
    }
    T("fim", V(topo));
    return topo == -1;                              /* sobrou algo aberto? */
}

int main(void) {
    printf("%d\n", balanceada("{a*(b+c)}"));
    printf("%d\n", balanceada("(a+[b)]"));
    printf("%d\n", balanceada("(a+b"));
    printf("%d\n", balanceada("a)"));
    printf("%d\n", balanceada("[[[[["));
    return 0;
}
