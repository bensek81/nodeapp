58

Tue Oct 12 2021 11:36:29 GMT+0000 (temps universel coordonné)

 2d vector

// Create a vector containing n  //vectors of size m, all u=initialized with 0 vector<vector<int> > vec( n , vector<int> (m, 0));  
#include <bits/stdc++.h> using namespace std; int main()  {   int rows = 2;   int cols = 2;   int val = 1;   vector< vector<int> > v(rows, vector<int> (cols, val));  /*creates 2d vector &ldquo;v[rows][cols]&rdquo; and initializes all elements to &ldquo;val == 1&rdquo; (default value is 0)*/   v[0][0] = 5;   v[1][1] = 4;   cout << v[0][0] << endl; //Output: 5cout << v[1][0] << endl; //Output: 1return 0;}

#include <bits/stdc++.h> using namespace std; main() { 	int r=2,c=3,val=1; 	vector<vector<int>> v(r,vector<int>(c,val));  	/*     2d vector &ldquo;v[r][c]&rdquo;;     all elements = val;      (default value is 0)     */ 	for(int i=0;i<r;i++)  		for(int j=0;j<c;j++)    			cout<<v[i][j]<<" ";         cout<<endl;   	/*     1 1 1     1 1 1     */ }
 // Initializing 2D vector "vect" with  // values  vector<vector<int> > vect{ { 1, 2, 3 },                             { 4, 5, 6 },                             { 7, 8, 9 } }; 
vector < vector < int >> v(row, vector < int > (col, val));

