67

Tue Oct 12 2021 11:36:30 GMT+0000 (temps universel coordonné)

 3d array in c++

//[2] is elements; [3] is rows in elements; [4] is column in elemnents  int a[2][3][2]= {         //Element 0         { {1, 2},            {2, 3},            {4, 5}                       },                           // Element 1         { {6, 7},            {8, 9},            {10, 11}                       }     };          cout << a[0][1][1]; // Prints 3
#include <array> 2 #include <iostream> 3 4 using namespace std; 5 6 //remember const! 7 const int ROWS = 2; 8 const int COLS = 3; 9 10 void printMatrix(array<array<int, COLS>, ROWS> matrix){ 11 //for each row 12 for (int row = 0; row < matrix.size(); ++row){ 13 //for each element in the current row 14 for (int col = 0; col < matrix[row].size(); ++col){ 15 cout << matrix[row][col] << ' '; 16 } 17 cout << endl; 18 } 19 }

void printMatrix(array < array < int, COLS > , ROWS > matrix) {
        for (auto row: matrix) { //auto infers that row is of type array<int, COLS> for (auto element : row){ cout << element << ' '; } cout << endl; }

