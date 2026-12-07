60

Fri Oct 15 2021 10:19:58 GMT+0000 (temps universel coordonné)

php func pass ref

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php

function add_five( & $value) {
    $value += 5;
}

$num = 2;
add_five($num);
echo $num; ?
>

<
/body> <
/html>

