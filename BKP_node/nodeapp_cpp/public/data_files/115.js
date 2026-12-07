115

Tue Oct 12 2021 11:36:36 GMT+0000 (temps universel coordonné)

 C++ and endl

// endl example #include <iostream>     // std::cout, std::end using namespace std; int main () {    int a=100;   double b=3.14;    cout << a;   cout << endl;              // manipulator inserted alone   cout << b << endl << a*b;  // manipulator in concatenated insertion   endl (cout);               // endl called as a regular function    return 0; }

