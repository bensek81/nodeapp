30

Fri Oct 15 2021 10:19:55 GMT+0000 (temps universel coordonné)

php continue

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
for ($x = 0; $x < 10; $x++) {
    if ($x == 4) {
        continue;
    }
    echo "The number is: $x <br>";
} ?
>

<
/body> <
/html>

