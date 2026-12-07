18

Tue Oct 12 2021 11:36:25 GMT+0000 (temps universel coordonné)

 &lt

#include <iostream>  #include <cstdlib>   using namespace std;   int main () {   int i;   cout<< "Check if command processor is available..."<<endl;   if (system(NULL)) cout << "command processor is available!!"<<endl;     else exit (EXIT_FAILURE);   cout<< "Executing command DIR..."<<endl;   i=system ("dir");   cout << "The value returned was:"<<i<<endl;   return 0; }

