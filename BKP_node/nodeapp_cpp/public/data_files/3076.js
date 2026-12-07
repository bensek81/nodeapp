3076

Tue Oct 12 2021 11:42:08 GMT+0000 (temps universel coordonné)

 memset in c++

/* memset example */ #include <stdio.h> #include <string.h>  int main () {   char str[] = "almost every programmer should know memset!";   memset (str,'-',6);   puts (str);   return 0; }  // Output: // ------ every programmer should know memset!

#include <cstring> memset(a, 0, sizeof(a));

memset(a, 0, sizeof(a)) memset(str, '#', sizeof(str));
/* memset example */
#include <stdio.h> #include <string.h>  int main () {   char str[] = "almost every programmer should know memset!";   memset (str,'-',6);   puts (str);   return 0; }  Output: ------ every programmer should know memset!
 // memset syntax void * memset ( void * ptr, int value, size_t num );
asdad

