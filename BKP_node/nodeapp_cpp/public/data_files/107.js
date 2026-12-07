107

Tue Oct 12 2021 11:36:35 GMT+0000 (temps universel coordonné)

 C++ Naive approach for Subarray Sums I in CSES

//ITNOG!//LOUCAS LOUKA!//HACKERS PLEASE DO NOT HACK ME!//GOD PLEASE MAKE ME A BETTER PROGRAMMER THAN THE PROGRAMMER I WAS THE LAST PLANCK TIME!#pragma GCC optimize ("Ofast")#pragma GCC optimize ("unroll-loops")#include <bits/stdc++.h>using namespace std;typedef long long int lli;typedef vector<lli> Vlli;lli SOLVE(Vlli A,lli N,lli M){    lli FI = 0,SI = 0,SUM = 0,CNT = 0;    for (;SI<N;)    {        if (SUM==M)        {            ++CNT;            ++SI;            SUM = 0;            FI = SI;        }        else if (SUM>M)        {            SUM = 0;            ++SI;            FI = SI;        }        SUM += A[FI];        ++FI;    }    return CNT;}int main (){    ios_base::sync_with_stdio(false);    cin.tie(NULL);    cout.tie(NULL);    //START    lli N,M;    cin>>N>>M;    Vlli A(N);    for (lli g=0;g<N;++g)        cin>>A[g];    cout<<SOLVE(A,N,M);    //END    exit(0);    return(0);}

