83

Tue Oct 12 2021 11:36:32 GMT+0000 (temps universel coordonné)

 Anonymous Object in C++

#include <iostream>   using namespace std;   class A {     public: A() //   constructor       {         cout << "Constructor executed" << endl;     }~A() // Destructor        {         cout << "Destructor executed" << endl;     } }; int main() {     A(); // calling constructor     A(); // calling constructor }

