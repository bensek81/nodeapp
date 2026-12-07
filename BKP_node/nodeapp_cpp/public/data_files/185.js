185

Tue Oct 12 2021 11:36:44 GMT+0000 (temps universel coordonné)

 Count set bits in an integer c++

//Method 1 	int count = __builtin_popcount(number); //Method 2 	int count = 0;     while (number) {         count += number & 1;         n >>= 1;     }
countBits = (n) => n.toString(2).split("0").join("").length;
//Method 1    int count = 0;    while (n)    {         count++;         n >>= 1;     } //Method 2 	int count = (int)log2(number)+1;

