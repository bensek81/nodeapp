127

Tue Oct 12 2021 11:36:37 GMT+0000 (temps universel coordonné)

 C++ drop last element of list

std::string res; // sample // do things   if (res.size() > 0 ) res.pop_back();   return res;  // typical next instruction // alternative   return res.substr(0, res.size() - 1);

