158

Fri Oct 15 2021 10:20:07 GMT+0000 (temps universel coordonné)

php var static

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php

function myTest() {
    static $x = 0;
    echo $x;
    $x++;
}

myTest();
echo "<br>";
myTest();
echo "<br>";
myTest(); ?
>

<
/body> <
/html>

