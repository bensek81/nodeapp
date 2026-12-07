59

Tue Oct 12 2021 11:36:29 GMT+0000 (temps universel coordonné)

 2d vector c++ declaration

vector < vector < int >> a(rows, vector < int > (cols));
vector < vector < int >> vec(N, vector < int > (M, INT_MAX));
Explanation::vector < vector < int >> --will take the formed container N--Think like row of 2 d Matrix vector < int > (M, INT_MAX) --In each row, there is again a vector associated with it, that will formed 2 d array.
myVector[Vector[0, 4, 2, 5], Vector[1, 4, 2]]; /*When you call for myVector[1].size() it would return 3 and [0] would return 4.  For the amount of rows (int vectors) in the 2d vector, you can just use myVector.size()  You can run this to see it in actions*/

