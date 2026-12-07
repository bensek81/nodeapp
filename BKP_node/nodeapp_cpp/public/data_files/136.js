136

Tue Oct 12 2021 11:36:38 GMT+0000 (temps universel coordonné)

 C++ is nan

/* isnan example */ #include <stdio.h>      /* printf */ #include <math.h>       /* isnan, sqrt */  int main() {   printf ("isnan(0.0)       : %d\n",isnan(0.0));   printf ("isnan(1.0/0.0)   : %d\n",isnan(1.0/0.0));   printf ("isnan(-1.0/0.0)  : %d\n",isnan(-1.0/0.0));   printf ("isnan(sqrt(-1.0)): %d\n",isnan(sqrt(-1.0)));   return 0; }

doubel a = 0;
bool isnan_a = std::isnan(a) || std::isnan(-a);

