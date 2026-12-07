43

Fri Oct 15 2021 10:19:56 GMT+0000 (temps universel coordonné)

php date7

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$startdate = strtotime("Saturday");
$enddate = strtotime("+6 weeks", $startdate);

while ($startdate < $enddate) {
    echo date("M d", $startdate).
    "<br>";
    $startdate = strtotime("+1 week", $startdate);
} ?
>

<
/body> <
/html>

