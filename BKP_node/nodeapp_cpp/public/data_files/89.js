89

Tue Oct 12 2021 11:36:33 GMT+0000 (temps universel coordonné)

 Ascending order of three number without using Loop in c++

#include<iostream>#include <conio.h>using namespace std;int main (){    int n1,n2,n3;    cout <<"Enter numbers.\n";    cout<<" first number=";    cin>>n1;    cout<<"second number=";    cin >> n2;    cout <<"third number=";    cin >>n3;    if (n1<n2 && n1<n3)    cout <<n1<<"less than"<<n2    <<" and"<<n3;    if (n2<n1 && n2<n3)    cout <<n2<<"less than"    <<n3<<" and "<<n1;    if (n3<n1 && n3 <n2)    cout <<n3<<" less than "    <<n1<< " and "<<n2;    return 0;    getch (); }

