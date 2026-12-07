145

Tue Oct 12 2021 11:36:39 GMT+0000 (temps universel coordonné)

 C++ prime number check

// 6k+-1 optimisation bool is_prime6(int num) {   int i;   if (num == 1)     return false;   if (num <= 3)     return true;   if (num % 2 == 0 || num % 3 == 0)     return false;   if (num < 25)     return true;   for (i = 5; i * i <= num; i += 6)     if (num % i == 0 || num % (i + 2) == 0)       return false;   return true; }

