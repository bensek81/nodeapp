6

Tue Oct 12 2021 11:36:23 GMT+0000 (temps universel coordonné)

 # in c++

You can use '#'
sign to get exact name of an argument passed to a macro: #define what_is(x) cerr << #x << " is " << x << endl;
int variable = 376;
what_is(variable); // prints "variable is 376"

