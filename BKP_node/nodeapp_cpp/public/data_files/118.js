118

Tue Oct 12 2021 11:36:36 GMT+0000 (temps universel coordonné)

 C++ array sort method

#include <bits/stdc++.h>  using namespace std;   #define size(arr) sizeof(arr)/sizeof(arr[0]);   int main(){      int a[5] = {5, 2, 6,3 ,5};     int n = size(a);     sort((a), a + n);     for(int i = 0; i < n; i++){         cout << a[i];     }       return 0;  }

#include <iostream> using namespace std;  #define MAX 100  int main() { 	//array declaration 	int arr[MAX]; 	int n,i,j; 	int temp; 	 	//read total number of elements to read 	cout<<"Enter total number of elements to read: "; 	cin>>n; 	 	//check bound 	if(n<0 || n>MAX) 	{ 		cout<<"Input valid range!!!"<<endl; 		return -1; 	} 	 	//read n elements 	for(i=0;i<n;i++) 	{ 		cout<<"Enter element ["<<i+1<<"] "; 		cin>>arr[i]; 	} 	 	//print input elements 	cout<<"Unsorted Array elements:"<<endl; 	for(i=0;i<n;i++) 		cout<<arr[i]<<"\t"; 	cout<<endl; 	 	//sorting - ASCENDING ORDER 	for(i=0;i<n;i++) 	{		 		for(j=i+1;j<n;j++) 		{ 			if(arr[i]>arr[j]) 			{ 				temp  =arr[i]; 				arr[i]=arr[j]; 				arr[j]=temp; 			} 		} 	} 	 	//print sorted array elements 	cout<<"Sorted (Ascending Order) Array elements:"<<endl; 	for(i=0;i<n;i++) 		cout<<arr[i]<<"\t"; 	cout<<endl;	 	 	 	return 0; 	 }

sort(arr, arr + length); //increase sort(arr, arr+length, greater<int>()); //decrease 
#include <algorithm> #include <iostream> #include <array> using namespace std;  int main() {     array<int, 5> arraysort{ 4,2,3,5,1 };     sort(arraysort.begin(), arraysort.end());     for (int i = 0; i < arraysort.size(); i++) {         cout << arraysort[i] << " ";     } 	return 0;  }

#include<bits/stdc++.h>  vector<int> v = { 6,1,4,5,2,3,0}; sort(v.begin() , v.end()); // {0,1,2,3,4,5,6} sorts ascending sort(v.begin(), v.end(), greater<int>()); // {6,5,4,3,2,1,0} sorts descending

#include <iostream> 2 #include <array> 3 #include <string> 4 #include <algorithm> 5 6 using namespace std; 7 8 int main(){ 9 array<string, 4> colours = {"blue", "black", "red", "green"}; 10 for (string colour : colours){ 11 cout << colour << ' '; 12 } 13 cout << endl; 14 sort(colours.begin(), colours.end()); 15 for (string colour : colours){ 16 cout << colour << ' '; 17 } 18 return 0; 19 } 66 20 21 /* 22 Output: 23 blue black red green 24 black blue green red 25 */

