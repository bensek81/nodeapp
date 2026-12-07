105

Tue Oct 12 2021 11:36:35 GMT+0000 (temps universel coordonné)

 C++ Dynamic allocation failing

int * foo;
foo = new(nothrow) int[5];
if (foo == nullptr) { // error assigning memory. Take measures. }
    foo = new int[5]; // if allocation fails, an exception is thrown  
    foo = new(nothrow) int[5];

