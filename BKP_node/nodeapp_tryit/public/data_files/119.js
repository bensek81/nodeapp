119

Fri Oct 15 2021 10:20:04 GMT+0000 (temps universel coordonné)

php oper not identical

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$x = 100;
$y = "100";

var_dump($x !== $y); // returns true because types are not equal
?
>

<
/body> <
/html>

