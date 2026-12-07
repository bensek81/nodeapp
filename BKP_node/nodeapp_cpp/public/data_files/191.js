191

Tue Oct 12 2021 11:36:44 GMT+0000 (temps universel coordonné)

 Dangling Pointer in cpp

int * p = new int; // request memory *p = 5; // store value  delete p; // free up the memory // now p is a dangling pointer  p = new int; // reuse for a new address

