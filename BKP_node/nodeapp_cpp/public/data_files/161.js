161

Tue Oct 12 2021 11:36:41 GMT+0000 (temps universel coordonné)

 C++ try catch

try { //do something } catch (const std::exception& e) {      std::cout << e.what(); // information from error printed }
    #include <stdexcept> #include <limits> #include <iostream>  using namespace std;  void MyFunc(int c) {     if (c > numeric_limits< char> ::max())         throw invalid_argument("MyFunc argument too large.");     //... }

    try { //do } catch (...){ 	//if error do }
        // exceptions #include <iostream> using namespace std;  int main () {   try   {     throw 20;   }   catch (int e)   {     cout << "An exception occurred. Exception Nr. " << e << '\n';   }   return 0; }

