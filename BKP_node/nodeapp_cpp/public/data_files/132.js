132

Tue Oct 12 2021 11:36:38 GMT+0000 (temps universel coordonné)

 C++ generate a random letter

#include <iostream>  int main() {     srand(time(0));     std::cout <<"random uppercase = " << char('A' + rand() % 26) << std::endl;     // or     std::cout <<"random uppercase = " << char('a' + rand() % 26) << std::endl; }

