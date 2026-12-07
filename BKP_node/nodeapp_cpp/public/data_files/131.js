131

Tue Oct 12 2021 11:36:37 GMT+0000 (temps universel coordonné)

 C++ fill string with random uppercase letters

#include <string>  using namespace std;  string CreateRandomChars(std::size_t ItemCount) {     string str;      for(unsigned i=0;i<ItemCount;++i)        str.push_back((rand() % 26) + 'A');     return str; }

