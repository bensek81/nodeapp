138

Tue Oct 12 2021 11:36:38 GMT+0000 (temps universel coordonné)

 C++ language

C++is a high - level, general - purpose programming language. //totally not right there ----------------------------------->
#include <iostream> using namespace std; class BaseClass { public:    void disp(){       cout<<"Function of Parent Class";    } }; class DerivedClass: public BaseClass{ public:    void disp() {       cout<<"Function of Child Class";    } }; int main() {    /* Reference of base class pointing to     * the object of child class.     */    BaseClass obj = DerivedClass();     obj.disp();    return 0; }

C++language is a direct descendant of C programming language with additional features such as type checking, object oriented programming, exception handling etc.It was developed by Bjarne Stroustrup.

