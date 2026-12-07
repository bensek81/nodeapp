157

Tue Oct 12 2021 11:36:40 GMT+0000 (temps universel coordonné)

 C++ string initialization

string s0; // s0 = &ldquo;&rdquo; string s1(&ldquo;Hello&rdquo;);                               // s1 = &ldquo;Hello&rdquo; string s2 (s1);                                  // s2 = &ldquo;Hello&rdquo; string s3 (s1, 1, 2);                            // s3 = &ldquo;el&rdquo; string s4 ("Hello World", 5);                     // s4 = &ldquo;Hello&rdquo; string s5 (5, &lsquo;*&rsquo;);                              // s5 = &ldquo;*****&rdquo; string s6 (s1.begin(), s1.begin()+3);              // s6 = &ldquo;Hel&rdquo;

