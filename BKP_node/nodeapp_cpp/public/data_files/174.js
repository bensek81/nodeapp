174

Tue Oct 12 2021 11:36:42 GMT+0000 (temps universel coordonné)

 Check whether K-th bit is set or not c++

void isKthBitSet(int n, int k) {
    if (n & (1 << (k - 1))) cout << "SET";
    else cout << "NOT SET";
}
n & (1 << (k - 1))(n >> (k - 1)) & 1

