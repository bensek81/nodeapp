3586

Tue Oct 12 2021 11:43:09 GMT+0000 (temps universel coordonné)

 right side pattern triangle   c++

output - * ** ** * ** ** ** ** * #include<bits/stdc++.h> using namespace std; int main() { 	int n; 	cin>>n;	 	for(int i=1;i<=n;i++){ 		for(int j=1;j<=n;j++){ 			if(j<=n-i) 			{ 				cout<<" "; 			}else{ 				cout<<"*"; 			} 			 		}cout<<endl; 	} }

