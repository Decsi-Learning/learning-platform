#include <stdio.h>
#include <string.h>

int main(void) {
    const char *nome = "Ana Souza", *curso = "Sistemas", *cidade = "Mariana";
    char buf[128];

    /* 1. Separadores: ';' entre os campos e '#' no fim do registro */
    int n1 = sprintf(buf, "%s;%s;%s#", nome, curso, cidade);
    printf("separadores: %s (%d bytes)\n", buf, n1);

    /* 2. Prefixo de 2 bytes no registro, com ';' entre os campos */
    int dados = sprintf(buf, "%s;%s;%s", nome, curso, cidade);
    printf("prefixo no registro: [%d]%s (%d bytes)\n", dados, buf, 2 + dados);

    /* 3. Prefixo de 1 byte em cada campo */
    int a = (int)strlen(nome), b = (int)strlen(curso), c = (int)strlen(cidade);
    printf("prefixo em cada campo: [%d]%s[%d]%s[%d]%s (%d bytes)\n", a, nome, b, curso, c, cidade, 3 + a + b + c);

    /* 4. Tamanho fixo: 30 + 20 + 20 bytes reservados */
    printf("tamanho fixo: %d bytes\n", 30 + 20 + 20);
    return 0;
}
