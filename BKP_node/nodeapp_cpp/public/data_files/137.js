137

Tue Oct 12 2021 11:36:38 GMT+0000 (temps universel coordonné)

 C++ keyboard input

#include <iostream>  // for std::cout and std::cin   int main() {     std::cout << "Enter a number: "; // ask user for a number       int x{ }; // define variable x to hold user input (and zero-initialize it)     std::cin >> x; // get number from keyboard and store it in variable x       std::cout << "You entered " << x << '\n';     return 0; }  Enter a number: 4 You entered 4

