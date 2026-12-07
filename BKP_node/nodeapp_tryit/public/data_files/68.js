68

Fri Oct 15 2021 10:19:58 GMT+0000 (temps universel coordonné)

php global global

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$x = 75;
$y = 25;

function addition() {
    $GLOBALS['z'] = $GLOBALS['x'] + $GLOBALS['y'];
}

addition();
echo $z; ?
>

<
/body> <
/html>

