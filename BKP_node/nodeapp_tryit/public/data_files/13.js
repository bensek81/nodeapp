13

Fri Oct 15 2021 10:19:53 GMT+0000 (temps universel coordonné)

php array num loop

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$cars = array("Volvo", "BMW", "Toyota");
$arrlength = count($cars);

for ($x = 0; $x < $arrlength; $x++) {
    echo $cars[$x];
    echo "<br>";
} ?
>

<
/body> <
/html>

