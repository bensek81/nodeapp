42

Fri Oct 15 2021 10:19:56 GMT+0000 (temps universel coordonné)

php date6

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$d = strtotime("tomorrow");
echo date("Y-m-d h:i:sa", $d).
"<br>";

$d = strtotime("next Saturday");
echo date("Y-m-d h:i:sa", $d).
"<br>";

$d = strtotime("+3 Months");
echo date("Y-m-d h:i:sa", $d).
"<br>"; ?
>

<
/body> <
/html>

