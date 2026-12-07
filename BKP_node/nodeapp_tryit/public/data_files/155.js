155

Fri Oct 15 2021 10:20:07 GMT+0000 (temps universel coordonné)

php var global keyword

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$x = 5;
$y = 10;

function myTest() {
    global $x, $y;
    $y = $x + $y;
}

myTest(); // run function
echo $y; // output the new value for variable $y
?
>

<
/body> <
/html>

