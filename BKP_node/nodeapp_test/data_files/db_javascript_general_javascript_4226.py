==============================
 remove last character from string  
==============================
#include <string.h> str[strlen(str)-1] = '\0';
String s = "Hello Worlds"; String end = ""; end = s.substring((0, s.length()-1));
private static String removeLastChar(String str) {     return str.substring(0, str.length() - 1); }
let str = "12345.00"; str = str.substring(0, str.length - 1); 
str = str.substring(0, str.length() - 1);
public String method(String str) {     if (str.charAt(str.length()-1)=='x'){         str = str.replace(str.substring(str.length()-1), "");         return str;     } else{         return str;     } }
  
==============================
4226 at  Tue Oct 12 2021 13:33:19 GMT+0100 (GMT+01:00)
==============================
