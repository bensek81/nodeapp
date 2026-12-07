154

Fri Oct 15 2021 10:20:07 GMT+0000 (temps universel coordonné)

php var global

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$x = 5; // global scope

function myTest() {
    // using x inside this function will generate an error
    echo "<p>Variable x inside function is: $x</p>";
}
myTest();

echo "<p>Variable x outside function is: $x</p>"; ?
>

<
/body> <
/html>

