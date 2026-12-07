93

Fri Oct 15 2021 10:20:01 GMT+0000 (temps universel coordonné)

php numbers numeric

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
// Check if the variable is numeric   
$x = 5985;
var_dump(is_numeric($x));

echo "<br>";

$x = "5985";
var_dump(is_numeric($x));

echo "<br>";

$x = "59.85" + 100;
var_dump(is_numeric($x));

echo "<br>";

$x = "Hello";
var_dump(is_numeric($x)); ?
>

<
/body> <
/html>

