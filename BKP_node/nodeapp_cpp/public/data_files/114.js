114

Tue Oct 12 2021 11:36:36 GMT+0000 (temps universel coordonné)

 C++ accessing in priority queue

/* Program to access an element of highest priority */ #include<iostream> #include<queue>     //Header-file for queue using namespace std;     int main() { priority_queue<int> p1; p1.push(35);     p1.push(40); p1.push(95); p1.push(25);    cout<<p1.top();      //fetch element of highest priority(maximum element) i.e 95 }

