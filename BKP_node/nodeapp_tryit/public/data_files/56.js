56

Fri Oct 15 2021 10:19:57 GMT+0000 (temps universel coordonné)

php filter4

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$int = 0;

if (filter_var($int, FILTER_VALIDATE_INT) === 0 || !filter_var($int, FILTER_VALIDATE_INT) === false) {
    echo("Integer is valid");
} else {
    echo("Integer is not valid");
} ?
>

<
/body> <
/html>

