#include <stdio.h>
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

#define BFR 4                      /* fator de blocagem: registros por bloco */

struct buffer {
    FILE *f;
    int   registros[BFR];          /* o bloco que está na memória */
    int   qtd;                     /* quantos registros o bloco tem */
    int   pos;                     /* próximo registro a entregar */
    int   acessos;                 /* quantas vezes fomos ao disco */
};

/* entrega o próximo registro; só vai ao disco quando o buffer acaba */
int lerRegistro(struct buffer *b, int *registro) {
    T("pede", V(b->pos), V(b->qtd), "acessos", b->acessos, ARR("buf", b->registros, b->qtd));
    if (b->pos == b->qtd) {
        b->qtd = (int)fread(b->registros, sizeof(int), BFR, b->f);
        b->pos = 0;
        if (b->qtd == 0) {
            T("acabou", "acessos", b->acessos);
            return 0;
        }
        b->acessos++;
        T("disco", V(b->qtd), "acessos", b->acessos, ARR("buf", b->registros, b->qtd));
    }
    T("entrega", V(b->pos), V(b->qtd), "acessos", b->acessos, ARR("buf", b->registros, b->qtd));
    *registro = b->registros[b->pos++];
    return 1;
}

int main(void) {
    FILE *f = fopen("numeros.dat", "w+b");
    for (int i = 1; i <= 10; i++) {
        fwrite(&i, sizeof(i), 1, f);
    }
    rewind(f);
    struct buffer b = {f, {0}, 0, 0, 0};
    int r, lidos = 0;
    T("criado");
    while (lerRegistro(&b, &r)) {
        lidos++;
    }
    T("fim", V(lidos), "acessos", b.acessos);
    printf("%d registros lidos com %d acessos ao disco\n", lidos, b.acessos);
    fclose(f);
    return 0;
}
