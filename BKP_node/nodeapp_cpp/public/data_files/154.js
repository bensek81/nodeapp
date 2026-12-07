154

Tue Oct 12 2021 11:36:40 GMT+0000 (temps universel coordonné)

 C++ std::string find and replace

#include <string> #include <regex>  using std::string;  string do_replace( string const & in, string const & from, string const & to ) {   return std::regex_replace( in, std::regex(from), to ); }  string test = "Remove all spaces"; std::cout << do_replace(test, " ", "") << std::endl;

