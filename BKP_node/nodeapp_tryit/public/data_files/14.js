14

Fri Oct 15 2021 10:19:53 GMT+0000 (temps universel coordonné)

php array rsort alpha

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$cars = array("Volvo", "BMW", "Toyota");
rsort($cars);

$clength = count($cars);
for ($x = 0; $x < $clength; $x++) {
    echo $cars[$x];
    echo "<br>";
} ?
>

<
/body> <
/html>

