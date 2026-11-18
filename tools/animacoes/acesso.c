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

#define POR_BLOCO 10                       /* registros por bloco */

struct registro {
    int chave;
    int dado;
};

/* busca sequencial: lê bloco por bloco, do começo, até achar a chave */
int sequencial(FILE *f, int chave, int *acessos) {
    struct registro bloco[POR_BLOCO];
    rewind(f);
    while (fread(bloco, sizeof(struct registro), POR_BLOCO, f) == POR_BLOCO) {
        (*acessos)++;
        T("leuBloco", "acessos", *acessos, "primeira", bloco[0].chave, "ultima", bloco[POR_BLOCO - 1].chave, V(chave));
        for (int i = 0; i < POR_BLOCO; i++) {
            if (bloco[i].chave == chave) {
                T("achouSeq", "acessos", *acessos, V(i));
                return 1;
            }
        }
    }
    return 0;
}

/* acesso direto: calcula em que bloco o registro está e lê só esse */
int direto(FILE *f, int rrn, int *acessos) {
    struct registro bloco[POR_BLOCO];
    T("calcula", V(rrn), "bloco", rrn / POR_BLOCO, "dentro", rrn % POR_BLOCO);
    fseek(f, (long)(rrn / POR_BLOCO) * sizeof(bloco), SEEK_SET);
    fread(bloco, sizeof(struct registro), POR_BLOCO, f);
    (*acessos)++;
    T("leuDireto", "acessos", *acessos, "bloco", rrn / POR_BLOCO, "chave", bloco[rrn % POR_BLOCO].chave);
    return bloco[rrn % POR_BLOCO].chave;
}

int main(void) {
    FILE *f = fopen("dados.dat", "w+b");
    for (int i = 0; i < 40; i++) {
        struct registro r = {100 + i, i};
        fwrite(&r, sizeof(r), 1, f);
    }
    T("criado");
    int acessos = 0;
    T("buscaSeq", "chave", 127);
    sequencial(f, 127, &acessos);
    printf("sequencial: %d acessos\n", acessos);
    acessos = 0;
    T("buscaDir", "rrn", 27);
    int chave = direto(f, 27, &acessos);
    printf("direto: %d acesso (chave %d)\n", acessos, chave);
    fclose(f);
    return 0;
}
