60

Tue Oct 12 2021 11:36:29 GMT+0000 (temps universel coordonné)

 2d vector print

for (auto lst: vec) {
    for (auto e: lst) {
        cout << e << " ";
    }
    cout << endl;
}
for (int i = 0; i < v.size(); i++)
    for (int j = 0; j < v[i].size(); j++) cout << v[i][j] << " ";
cout << endl;
// A recursive function able to print a vector // of an arbitrary amount of dimensions. template<typename T> static void show(T vec) {   std::cout << vec; }   template<typename T> static void show(std::vector<T> vec) {   int size = vec.size();   if (size <= 0) {     std::cout << "invalid vector";     return;   }   std::cout << '{';   for (int l = 0; l < size - 1; l++) {     show(vec[l]);     std::cout << ',';   }   show(vec[size - 1]);   std::cout << '}'; }

