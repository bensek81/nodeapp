3329

Tue Oct 12 2021 11:42:37 GMT+0000 (temps universel coordonné)

 prime number generator c++

#include <vector> int main() {     std::vector<int> primes;     primes.push_back(2);     for(int i=3; i < 100; i++)     {         bool prime=true;         for(int j=0;j<primes.size() && primes[j]*primes[j] <= i;j++)         {             if(i % primes[j] == 0)             {                 prime=false;                 break;             }         }         if(prime)          {             primes.push_back(i);             cout << i << " ";         }     }      return 0; }

