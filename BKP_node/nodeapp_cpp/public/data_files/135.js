135

Tue Oct 12 2021 11:36:38 GMT+0000 (temps universel coordonné)

 C++ invalid use of 'this' outside of a non-static member function

/**  * your function may not be part of an object  * didn't you forget how to declare a member function?  */
returnType className::function_name(type arg1, type arg2, type argN) { //any code }

