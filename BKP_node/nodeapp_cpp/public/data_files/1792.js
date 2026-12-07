1792

Tue Oct 12 2021 11:39:43 GMT+0000 (temps universel coordonné)

 deep copy c++

// DEEP COPY class X { private:     int i;     int *pi; public:     X()         : pi(new int)     { }     X(const X& copy)   // <-- copy ctor         : i(copy.i), pi(new int(*copy.pi))  // <-- note this line in particular!     { } }; 
//SHALLOW COPY class X { private:     int i;     int *pi; public:     X()         : pi(new int)     { }     X(const X& copy)   // <-- copy ctor         : i(copy.i), pi(copy.pi)     { } };

