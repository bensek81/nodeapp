30

Tue Oct 12 2021 11:36:26 GMT+0000 (temps universel coordonné)

 ? in cpp

int nums[100] = {
    0
}; // initiallize all values to 0  int nums[5] = {1,2,3,4,5};  // type name[size] = {values};
e = ((a < d) ? (a++) : (a = d)) //advance if else condition
int foo[5];#include <iostream>     // macro definition  #define LIMIT 5   int main()  {      for (int i = 0; i < LIMIT; i++) {          std::cout << i << "\n";      }         return 0;  }

You can use '#'
sign to get exact name of an argument passed to a macro: #define what_is(x) cerr << #x << " is " << x << endl;
int variable = 376;
what_is(variable); // prints "variable is 376"

