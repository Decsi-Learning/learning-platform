#include <stdio.h>
#include <string.h>
#include <ctype.h>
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
#include <ctype.h>

struct aluno {
    int  matricula;                /* chave primária: identifica UM aluno */
    char nome[12];                 /* chave secundária: pode repetir; guardado em MAIÚSCULAS */
};

/* forma canônica da chave: tudo em maiúsculas */
void canonica(char *s) {
    for (; *s; s++) {
        *s = (char)toupper((unsigned char)*s);
    }
}

/* chave secundária: acha TODOS os alunos com esse nome */
int buscaPorNome(FILE *f, const char *digitado) {
    struct aluno a;
    char chave[12];
    int achados = 0;
    strcpy(chave, digitado);
    T("digitou", "tam", (int)strlen(chave), "letra", chave[0]);
    canonica(chave);
    T("canonica", "letra", chave[0]);
    rewind(f);
    for (int rrn = 0; fread(&a, sizeof(a), 1, f) == 1; rrn++) {
        T("compara", V(rrn), "igual", strcmp(a.nome, chave) == 0);
        if (strcmp(a.nome, chave) == 0) {
            printf("achei a matricula %d\n", a.matricula);
            achados++;
        }
    }
    T("fimNome", V(achados));
    return achados;
}

/* chave primária: para no primeiro registro, porque só existe um */
int buscaPorMatricula(FILE *f, int matricula, struct aluno *a) {
    rewind(f);
    for (int rrn = 0; fread(a, sizeof(*a), 1, f) == 1; rrn++) {
        T("comparaMat", V(rrn), V(matricula), "igual", a->matricula == matricula);
        if (a->matricula == matricula) {
            T("achouMat", V(rrn));
            return 1;
        }
    }
    return 0;
}

int main(void) {
    FILE *f = fopen("alunos.dat", "w+b");
    struct aluno alunos[5] = {{1001, "ANA"}, {1002, "BETO"}, {1003, "LUIZ"}, {1004, "ANA"}, {1005, "EVA"}};
    fwrite(alunos, sizeof(alunos[0]), 5, f);
    T("criado");
    buscaPorNome(f, "ana");
    struct aluno a;
    T("pedeMat", "matricula", 1003);
    buscaPorMatricula(f, 1003, &a);
    printf("matricula 1003: %s\n", a.nome);
    fclose(f);
    return 0;
}
