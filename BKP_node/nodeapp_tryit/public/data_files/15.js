15

Fri Oct 15 2021 10:19:53 GMT+0000 (temps universel coordonné)

php array rsort num

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$numbers = array(4, 6, 2, 22, 11);
rsort($numbers);

$arrlength = count($numbers);
for ($x = 0; $x < $arrlength; $x++) {
    echo $numbers[$x];
    echo "<br>";
} ?
>

<
/body> <
/html>

