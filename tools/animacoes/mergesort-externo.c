#include <stdio.h>
#include <stdarg.h>
#include <stdlib.h>

/* ---- Rastreador: as linhas T(...) e H(...) e o trecho OCULTO NÃO aparecem na aula (ver lib.js) ---- */
#define V(x) #x, (int)(x)
#define ARR(n, p, c) "@" n, (int *)(p), (int)(c)
#define T(tag, ...) trace(tag, ##__VA_ARGS__, (const char *)0)
#define H(x) x
//---MOSTRAR---
#include <stdio.h>
#include <stdlib.h>

#define N 6                         /* n: registros que cabem na memória (bem pequeno, só para a animação) */

typedef struct {                    /* buffer de entrada de um arquivo ordenado */
    FILE *f;
    int  *dados;
    int   pos, max;                 /* posição atual e quantidade de valores válidos */
} Entrada;
//---OCULTO---
static Entrada *G_e;
static int G_n;
static void le_arquivo(const char *rotulo, const char *nome) {
    FILE *f = fopen(nome, "r");
    int x, primeiro = 1;
    printf(" @%s=", rotulo);
    if (f) {
        while (fscanf(f, "%d", &x) == 1) { printf(primeiro ? "%d" : ",%d", x); primeiro = 0; }
        fclose(f);
    }
}
static void trace(const char *tag, ...) {
    va_list ap;
    const char *nome;
    int i, j;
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
    le_arquivo("dados", "dados.txt");
    le_arquivo("t1", "Temp1.txt");
    le_arquivo("t2", "Temp2.txt");
    le_arquivo("saida", "saida.txt");
    for (i = 0; i < G_n; i++) {
        printf(" @b%d=", i);
        for (j = G_e[i].pos; j < G_e[i].max; j++) printf(j > G_e[i].pos ? ",%d" : "%d", G_e[i].dados[j]);
    }
    printf("\n");
}
static void cria_dados(void) {
    static const int d[9] = {7, 3, 9, 1, 8, 5, 2, 6, 4};
    FILE *f = fopen("dados.txt", "w");
    for (int i = 0; i < 9; i++) fprintf(f, "%d\n", d[i]);
    fclose(f);
}
//---FIM-OCULTO---

static int compara(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

static void salva(const char *nome, const int *v, int tam) {
    FILE *f = fopen(nome, "a");
    for (int i = 0; i < tam; i++) fprintf(f, "%d\n", v[i]);
    fclose(f);
}

/* Fase 1: gera os k arquivos ordenados Temp1.txt, Temp2.txt, ... */
static int criaArquivosOrdenados(const char *nome) {
    int v[N], total = 0, k = 0;
    char tmp[32];
    FILE *f = fopen(nome, "r");
    T("p1_ini");
    while (fscanf(f, "%d", &v[total]) == 1) {
        if (++total == N) {                       /* memória cheia */
            T("p1_cheia", V(total), V(k), ARR("mem", v, total));
            sprintf(tmp, "Temp%d.txt", ++k);
            T("p1_ordena", V(total), V(k), ARR("mem", v, total));
            qsort(v, total, sizeof(int), compara);
            T("p1_salva", V(total), V(k), ARR("mem", v, total));
            salva(tmp, v, total);
            total = 0;
        }
    }
    if (total > 0) {                              /* sobrou um pedaço */
        T("p1_resto", V(total), V(k), ARR("mem", v, total));
        sprintf(tmp, "Temp%d.txt", ++k);
        T("p1_ordena2", V(total), V(k), ARR("mem", v, total));
        qsort(v, total, sizeof(int), compara);
        T("p1_salva2", V(total), V(k), ARR("mem", v, total));
        salva(tmp, v, total);
    }
    fclose(f);
    T("p1_fim", V(k));
    return k;
}

static void preencheBuffer(Entrada *e, int b) {
    if (e->f == NULL) return;
    e->pos = e->max = 0;
    while (e->max < b && fscanf(e->f, "%d", &e->dados[e->max]) == 1) e->max++;
    T("preenche", "idx", (int)(e - G_e), V(b), "max", e->max);
    if (e->max < b) { fclose(e->f); e->f = NULL; }   /* acabou o arquivo */
}

/* Procura o menor valor entre as "cabeças" dos k buffers: custo O(k) */
static int procuraMenor(Entrada *e, int k, int b, int *menor) {
    int idx = -1;
    T("olha", V(k));
    for (int i = 0; i < k; i++)
        if (e[i].pos < e[i].max &&
            (idx == -1 || e[i].dados[e[i].pos] < e[idx].dados[e[idx].pos]))
            idx = i;
    if (idx == -1) return 0;                      /* todos os buffers vazios */
    T("acha", V(idx));
    *menor = e[idx].dados[e[idx].pos++];
    T("esvazia", V(idx), "se", e[idx].pos == e[idx].max);
    if (e[idx].pos == e[idx].max) preencheBuffer(&e[idx], b);
    return 1;
}

/* Fase 2: intercala os k arquivos de uma só vez, com k+1 buffers de tamanho b */
static void merge(const char *saida, int k, int b) {
    Entrada *e = malloc(k * sizeof(Entrada));
    int *buf = malloc(b * sizeof(int)), qtd = 0, menor;
    char tmp[32];
    H(G_e = e;)
    T("m_ini", V(k), V(b));
    for (int i = 0; i < k; i++) {
        sprintf(tmp, "Temp%d.txt", i + 1);
        e[i].f = fopen(tmp, "r");
        e[i].dados = malloc(b * sizeof(int));
        H(G_n = i + 1;)
        preencheBuffer(&e[i], b);
    }
    T("m_laco", V(k), V(b));
    while (procuraMenor(e, k, b, &menor)) {
        T("guarda", V(menor), V(qtd), ARR("out", buf, qtd));
        buf[qtd++] = menor;
        if (qtd == b) {                           /* saída cheia */
            T("saidaCheia", V(qtd), ARR("out", buf, qtd));
            salva(saida, buf, b);
            qtd = 0;
        }
    }
    if (qtd > 0) {
        T("resto", V(qtd), ARR("out", buf, qtd));
        salva(saida, buf, qtd);
    }
    T("m_fim");
    for (int i = 0; i < k; i++) free(e[i].dados);
    free(e); free(buf);
    H(G_n = 0;)
}

void mergeSortExterno(const char *nome, const char *saida) {
    T("fase1");
    int k = criaArquivosOrdenados(nome);
    T("tamb", V(k), "b", N / (k + 1));
    int b = N / (k + 1);                          /* tamanho de cada buffer */
    char tmp[32];
    if (b < 1) b = 1;
    remove(saida);
    T("fase2", V(k), V(b));
    merge(saida, k, b);
    T("limpa", V(k));
    for (int i = 1; i <= k; i++) { sprintf(tmp, "Temp%d.txt", i); remove(tmp); }
    T("fim");
}

int main(void) {
    H(cria_dados();)
    mergeSortExterno("dados.txt", "saida.txt");
    return 0;
}
