#include <stdio.h>
#include <string.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
static FILE *G_out;
//---MOSTRAR---
#include <stdio.h>
#include <string.h>

struct cabecalho {
    int topo;                      /* RRN do primeiro registro livre (-1 se não há) */
    int quantidade;                /* quantos registros o arquivo tem */
};

struct registro {
    char nome[12];                 /* se nome[0] == '*', o registro foi removido */
    int proximoLivre;              /* só vale nos removidos */
};
//---OCULTO---
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    struct cabecalho cab;
    struct registro r;
    int i;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    fflush(G_out);
    FILE *g = fopen("novo.dat", "rb");
    printf(" @novo=");
    if (g) {
        fseek(g, sizeof(cab), SEEK_SET);
        for (i = 0; fread(&r, sizeof(r), 1, g) == 1; i++) printf(i ? ",%d" : "%d", r.nome[0]);
        fclose(g);
    }
    printf("\n");
}
//---FIM-OCULTO---

/* Copia o arquivo para outro, pulando os registros removidos */
void compactar(const char *origem, const char *destino) {
    FILE *in = fopen(origem, "rb");
    FILE *out = fopen(destino, "wb");
    H(G_out = out;)
    struct cabecalho cab, novo = {-1, 0};
    struct registro r;
    fread(&cab, sizeof(cab), 1, in);
    fwrite(&novo, sizeof(novo), 1, out);           /* cabeçalho provisório */
    T("comeca", V(cab.quantidade));
    for (int rrn = 0; rrn < cab.quantidade; rrn++) {
        fread(&r, sizeof(r), 1, in);
        T("olha", V(rrn), "removido", r.nome[0] == '*', "nome", r.nome[0]);
        if (r.nome[0] == '*') {
            T("pula", V(rrn), "novoRRN", novo.quantidade);
            continue;                              /* pula os removidos */
        }
        T("copia", V(rrn), "novoRRN", novo.quantidade, "nome", r.nome[0]);
        fwrite(&r, sizeof(r), 1, out);
        novo.quantidade++;
    }
    T("fecha", "novaQtd", novo.quantidade);
    rewind(out);
    fwrite(&novo, sizeof(novo), 1, out);           /* cabeçalho certo */
    fclose(in);
    fclose(out);
}

int main(void) {
    FILE *f = fopen("antigo.dat", "wb");
    struct cabecalho cab = {5, 8};
    struct registro regs[8] = {{"A", 0}, {"*", -1}, {"C", 0}, {"D", 0}, {"*", 1}, {"*", 4}, {"G", 0}, {"H", 0}};
    fwrite(&cab, sizeof(cab), 1, f);
    fwrite(regs, sizeof(regs[0]), 8, f);
    fclose(f);
    compactar("antigo.dat", "novo.dat");
    T("fim");
    f = fopen("novo.dat", "rb");
    fread(&cab, sizeof(cab), 1, f);
    printf("topo = %d, quantidade = %d\n", cab.topo, cab.quantidade);
    for (int i = 0; i < cab.quantidade; i++) {
        fread(&regs[0], sizeof(regs[0]), 1, f);
        printf("RRN %d: %s\n", i, regs[0].nome);
    }
    fclose(f);
    return 0;
}
