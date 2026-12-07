122

Tue Oct 12 2021 11:36:37 GMT+0000 (temps universel coordonné)

 C++ convert integer to digits, as vector

// Convert integer to vector of digits vector<int> int_to_vector(long long n) {      vector<int> vec;     while (n != 0) {         vec.push_back(n);         n /= 10;     }     reverse(vec.begin(), vec.end());     return vec; }

