#include <stdio.h>
#include <string.h>
#include <stdarg.h>

/* ---- Rastreador: T(...), H(...) e o trecho OCULTO não aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
static FILE *G_f;
static int G_mudo;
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
    if (G_mudo) return;
    va_start(ap, tag);
    printf("%s", tag);
    while ((nome = va_arg(ap, const char *)) != 0) printf(" %s=%d", nome, va_arg(ap, int));
    va_end(ap);
    fflush(G_f);
    FILE *g = fopen("livres.dat", "rb");
    if (fread(&cab, sizeof(cab), 1, g) == 1) {
        printf(" topo=%d quantidade=%d @nomes=", cab.topo, cab.quantidade);
        for (i = 0; i < cab.quantidade; i++) {
            fread(&r, sizeof(r), 1, g);
            printf(i ? ",%d" : "%d", r.nome[0]);
        }
        fseek(g, sizeof(cab), SEEK_SET);
        printf(" @proximos=");
        for (i = 0; i < cab.quantidade; i++) {
            fread(&r, sizeof(r), 1, g);
            printf(i ? ",%d" : "%d", r.proximoLivre);
        }
    }
    fclose(g);
    printf("\n");
}
//---FIM-OCULTO---

/* RRN -> posição no arquivo: pula o cabeçalho e depois rrn registros */
long posicao(int rrn) {
    return sizeof(struct cabecalho) + (long)rrn * sizeof(struct registro);
}

int inserir(FILE *f, const char *nome) {
    struct cabecalho cab;
    struct registro r = {{0}, 0};
    rewind(f);
    fread(&cab, sizeof(cab), 1, f);
    T("i_le", "c", nome[0]);
    int rrn;
    if (cab.topo != -1) {
        struct registro livre;
        T("i_usa", V(cab.topo), "c", nome[0]);
        rrn = cab.topo;                            /* reaproveita o topo da pilha */
        fseek(f, posicao(rrn), SEEK_SET);
        fread(&livre, sizeof(livre), 1, f);
        cab.topo = livre.proximoLivre;
    } else {
        T("i_fim", V(cab.quantidade), "c", nome[0]);
        rrn = cab.quantidade;                      /* pilha vazia: grava no fim */
        cab.quantidade++;
    }
    strcpy(r.nome, nome);
    T("i_grava", V(rrn), "c", nome[0]);
    fseek(f, posicao(rrn), SEEK_SET);
    fwrite(&r, sizeof(r), 1, f);
    T("i_cab", V(rrn), "c", nome[0], "novoTopo", cab.topo, "novaQtd", cab.quantidade);
    rewind(f);
    fwrite(&cab, sizeof(cab), 1, f);
    return rrn;
}

void remover(FILE *f, int rrn) {
    struct cabecalho cab;
    struct registro r = {{0}, 0};
    rewind(f);
    fread(&cab, sizeof(cab), 1, f);
    T("r_marca", V(rrn));
    strcpy(r.nome, "*");                           /* marca de removido */
    T("r_aponta", V(rrn), "topoAtual", cab.topo);
    r.proximoLivre = cab.topo;                     /* aponta para o antigo topo */
    T("r_grava", V(rrn), "proximo", r.proximoLivre);
    fseek(f, posicao(rrn), SEEK_SET);
    fwrite(&r, sizeof(r), 1, f);
    T("r_topo", V(rrn));
    cab.topo = rrn;                                /* o removido vira o topo */
    T("r_cab", V(rrn), "novoTopo", cab.topo);
    rewind(f);
    fwrite(&cab, sizeof(cab), 1, f);
}

void mostrar(FILE *f) {
    struct cabecalho cab;
    struct registro r;
    rewind(f);
    fread(&cab, sizeof(cab), 1, f);
    printf("topo = %d\n", cab.topo);
    for (int rrn = 0; rrn < cab.quantidade; rrn++) {
        fread(&r, sizeof(r), 1, f);
        if (r.nome[0] == '*') {
            printf("RRN %d: * -> %d\n", rrn, r.proximoLivre);
        } else {
            printf("RRN %d: %s\n", rrn, r.nome);
        }
    }
}

int main(void) {
    FILE *f = fopen("livres.dat", "w+b");
    H(G_f = f; G_mudo = 1;)
    struct cabecalho cab = {-1, 0};
    fwrite(&cab, sizeof(cab), 1, f);
    for (char c = 'A'; c <= 'F'; c++) {
        char nome[2] = {c, 0};
        inserir(f, nome);
    }
    H(G_mudo = 0;)
    T("inicio");
    remover(f, 2);
    remover(f, 4);
    inserir(f, "G");
    inserir(f, "H");
    inserir(f, "I");
    T("fim");
    mostrar(f);
    fclose(f);
    return 0;
}
