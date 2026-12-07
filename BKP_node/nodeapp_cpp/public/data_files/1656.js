1656

Tue Oct 12 2021 11:39:28 GMT+0000 (temps universel coordonné)

 cpp #include "" <>

#include <iostream> #include "foop.h"  int main(int argc, char *argv[]) { int x=42; std::cout << x <<std::endl; std::cout << foo(x) << std::endl; return 0; }

#include <iostream>  // Searches iostream in Standard C++ Header files but not in the Current file's folder #include "myiostream.h" // Searcher myiostream.h in the Current file's folder and also the Standard Header files

