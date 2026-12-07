159

Tue Oct 12 2021 11:36:40 GMT+0000 (temps universel coordonné)

 C++ sum a vector of digits

accumulate(a.begin(), a.end(), 0);
// Sum digits in vector int digit_sum(vector<int> num) {     int sum = 0;     for (auto x : num) sum += x;     return sum; }

