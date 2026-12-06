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

struct funcionario {
    char nome[30];
    char cpf[9];
    int  salario;
    int  cod_cargo;
    char departamento[20];
};                                                 /* sizeof = 68 */

/* lê o registro de número rrn (contado de 0) */
int lerPorRRN(FILE *f, struct funcionario *r, long rrn) {
    T("calcula", V(rrn), "tam", (int)sizeof(struct funcionario));
    long posicao = rrn * (long)sizeof(struct funcionario);
    T("pula", V(rrn), V(posicao));
    if (fseek(f, posicao, SEEK_SET) != 0) {
        return 0;
    }
    T("le", V(rrn), V(posicao));
    int ok = fread(r, sizeof(struct funcionario), 1, f) == 1;
    T("resultado", V(rrn), V(posicao), V(ok));
    return ok;
}

int main(void) {
    FILE *f = fopen("func.dat", "w+b");
    const char *nomes[5] = {"Ana", "Bruno", "Carla", "Davi", "Eva"};
    for (int i = 0; i < 5; i++) {
        struct funcionario r = {0};
        strcpy(r.nome, nomes[i]);
        fwrite(&r, sizeof(r), 1, f);
    }
    T("criado");
    struct funcionario lido;
    long pedidos[3] = {3, 0, 7};
    for (int i = 0; i < 3; i++) {
        T("pede", "rrn", (int)pedidos[i]);
        if (lerPorRRN(f, &lido, pedidos[i])) {
            T("mostra", "rrn", (int)pedidos[i], "letra", lido.nome[0]);
            printf("RRN %ld: %s\n", pedidos[i], lido.nome);
        } else {
            T("naoTem", "rrn", (int)pedidos[i]);
            printf("RRN %ld: nao existe\n", pedidos[i]);
        }
    }
    fclose(f);
    return 0;
}
