3072

Tue Oct 12 2021 11:42:08 GMT+0000 (temps universel coordonné)

 memoization fibonacci c++

#include <map>  int fibonacci(int n, std::map<int, int> values) {   if (n==0 || n==1)     return n;   std::map<int,int>::iterator iter = values.find(n);   if (iter == values.end())   {     return values[n] = fibonacci(n-1) + fibonacci(n-2);   }   else   {     return iter->second;   } }

#include <map>  int fibonacci(int n) {   static std::map<int, int> values;   if (n==0 || n==1)     return n;   std::map<int,int>::iterator iter = values.find(n);   if (iter == values.end())   {     return values[n] = fibonacci(n-1) + fibonacci(n-2);   }   else   {     return iter->second;   } }

