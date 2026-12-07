51

Fri Oct 15 2021 10:19:57 GMT+0000 (temps universel coordonné)

php exceptions throw

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php

function divide($dividend, $divisor) {
    if ($divisor == 0) {
        throw new Exception("Division by zero");
    }
    return $dividend / $divisor;
}

echo divide(5, 0); ?
>

<
/body> <
/html>

