157

Fri Oct 15 2021 10:20:07 GMT+0000 (temps universel coordonné)

php var local

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php

function myTest() {
    $x = 5; // local scope
    echo "<p>Variable x inside function is: $x</p>";
}
myTest();

// using x outside the function will generate an error
echo "<p>Variable x outside function is: $x</p>"; ?
>

<
/body> <
/html>

