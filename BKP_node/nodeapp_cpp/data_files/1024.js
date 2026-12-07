1024

Tue Oct 12 2021 11:38:14 GMT+0000 (temps universel coordonné)

 c++ loop through int array

#include <iostream> #include <array>  int main() { 	int aNumbers[] = { 0, 1, 2, 3, 4, 5 }; 	int count = 0;	 	 	for (int aNumber : aNumbers) 	{		 		std::cout << "Element "<< count << " : " << aNumber << std::endl; 		count++; 	} }

