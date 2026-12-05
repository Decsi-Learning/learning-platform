#include <stdio.h>
#include <string.h>

#define MAX 64

/* ultimo[c]: última posição da letra c no padrão (-1 se ela não existe) */
static void tabelaCaractereRuim(const char *p, int m, int ultimo[256]) {
    for (int c = 0; c < 256; c++) {
        ultimo[c] = -1;
    }
    for (int i = 0; i < m; i++) {
        ultimo[(unsigned char)p[i]] = i;
    }
}

/* bom[j + 1]: quanto andar quando o erro acontece na posição j (j = -1: casou tudo) */
static void tabelaSufixoBom(const char *p, int m, int bom[]) {
    for (int j = -1; j < m; j++) {
        int k = m - 1 - j;                         /* tamanho do sufixo que já casou */
        for (int s = 1; s <= m; s++) {
            int serve = 1;
            for (int i = 0; i < k; i++) {
                int pos = m - 1 - i;
                if (pos - s >= 0 && p[pos - s] != p[pos]) {
                    serve = 0;
                }
            }
            if (serve && (j < 0 || j - s < 0 || p[j - s] != p[j])) {
                bom[j + 1] = s;
                break;
            }
        }
    }
}

void boyerMoore(const char *t, const char *p) {
    int n = strlen(t), m = strlen(p);
    int ultimo[256], bom[MAX];
    tabelaCaractereRuim(p, m, ultimo);
    tabelaSufixoBom(p, m, bom);
    int s = 0;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && p[j] == t[s + j]) {       /* compara da direita para a esquerda */
            j--;
        }
        if (j < 0) {
            printf("achei em %d\n", s);
            s += bom[0];
        } else {
            int ruim = j - ultimo[(unsigned char)t[s + j]];
            s += ruim > bom[j + 1] ? ruim : bom[j + 1];   /* vale o maior dos dois */
        }
    }
}

int main(void) {
    boyerMoore("HERE IS A SIMPLE EXAMPLE", "EXAMPLE");
    return 0;
}
