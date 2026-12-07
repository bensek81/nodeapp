156

Fri Oct 15 2021 10:20:07 GMT+0000 (temps universel coordonné)

php var globals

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
    $GLOBALS['y'] = $GLOBALS['x'] + $GLOBALS['y'];
}

myTest();
echo $y; ?
>

<
/body> <
/html>

