101

Tue Oct 12 2021 11:36:34 GMT+0000 (temps universel coordonné)

 C++ C2027

// C2027_b.cpp class A; A& CreateA();  class B; B* CreateB();  int main() {    CreateA();   // C2027    CreateB();   // OK }

