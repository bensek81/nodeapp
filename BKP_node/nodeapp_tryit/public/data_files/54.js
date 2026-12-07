54

Fri Oct 15 2021 10:19:57 GMT+0000 (temps universel coordonné)

php filter2

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$str = "<h1>Hello World!</h1>";
$newstr = filter_var($str, FILTER_SANITIZE_STRING);
echo $newstr; ?
>

<
/body> <
/html>

