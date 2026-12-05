#include <stdio.h>
#include <string.h>

/* Lê o próximo campo: devolve o tamanho dele, ou -1 se acabou o arquivo.
   Os campos são separados pelo caractere delimitador (aqui, '|'). */
int lerCampo(FILE *f, char *campo, char delimitador) {
    int tam = 0, c;
    while ((c = fgetc(f)) != EOF) {
        if (c == delimitador) {
            campo[tam] = '\0';
            return tam;                    /* terminou um campo (pode ser vazio) */
        }
        campo[tam++] = (char)c;
    }
    campo[tam] = '\0';
    return tam > 0 ? tam : -1;             /* último campo, sem delimitador no fim */
}

int main(void) {
    FILE *f = fopen("campos.txt", "w+");
    fputs("Ana Souza|Sistemas|Mariana", f);
    rewind(f);
    char campo[50];
    int contador = 0;
    while (lerCampo(f, campo, '|') >= 0) {
        contador++;
        printf("Campo #%d: %s\n", contador, campo);
    }
    fclose(f);
    return 0;
}
