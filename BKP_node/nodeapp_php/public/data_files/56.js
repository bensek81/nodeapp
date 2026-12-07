56

Tue Oct 12 2021 10:12:07 GMT+0000 (temps universel coordonné)

 Array and string offset access syntax with curly braces is deprecated

Let 's say you have something like this in your code:  $str = "test"; echo($str{0});  since PHP 7.4 curly braces method to get individual characters inside a string has been deprecated, so change the above syntax into this:  $str = "test"; echo($str[0]);

