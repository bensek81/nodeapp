52

Fri Oct 15 2021 10:19:57 GMT+0000 (temps universel coordonné)

php exceptions try catch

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

try {
    echo divide(5, 0);
} catch (Exception $e) {
    echo "Unable to divide.";
} ?
>

<
/body> <
/html>

