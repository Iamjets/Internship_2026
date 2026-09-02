#include <stdio.h>
#include <string.h>

int main() {
    char name[100];

    printf("Enter your name: ");
    fgets(name, sizeof(name), stdin);

    printf("Number of characters: %lu\n", strlen(name) - 1);

    return 0;
}