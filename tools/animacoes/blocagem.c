#include <stdio.h>

int main(void) {
    int B = 512;                         /* tamanho do bloco, em bytes */
    int R = 71;                          /* tamanho do registro, em bytes */
    int total = 10000;                   /* quantos registros o arquivo tem */

    int bfr = B / R;                     /* fator de blocagem (a divisão de inteiros arredonda para baixo) */
    int sobra = B - bfr * R;             /* bytes sem uso em cada bloco (não espalhada) */
    int blocosNao = (total + bfr - 1) / bfr;               /* teto de total / bfr */
    int blocosEsp = (total * R + B - 1) / B;               /* espalhada: aproveita a sobra */

    printf("bfr = %d, sobra por bloco = %d bytes\n", bfr, sobra);
    printf("blocos (nao espalhada) = %d\n", blocosNao);
    printf("blocos (espalhada)     = %d\n", blocosEsp);

    int rrn = 20;                        /* onde está o registro de RRN 20? */
    int bloco = rrn / bfr;               /* número do bloco, contado de 0 */
    int dentro = (rrn % bfr) * R;        /* byte dentro do bloco */
    printf("RRN %d: bloco %d, byte %d do bloco, byte %d do arquivo\n", rrn, bloco, dentro, bloco * B + dentro);
    return 0;
}
