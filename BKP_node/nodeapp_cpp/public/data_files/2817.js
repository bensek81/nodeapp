2817

Tue Oct 12 2021 11:41:36 GMT+0000 (temps universel coordonné)

 insert element in array c++

#include <iostream>  using namespace std  int main() { 	int Array[] = {0}     for (int i = 1; i < 15; i++) {        	cin >> Array[i];     };     return 0; }

int main() {
    int array[10];
    for (int & i: array) {
        std::cin >> i;
    }
}

