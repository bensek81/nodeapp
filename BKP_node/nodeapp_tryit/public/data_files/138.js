138

Fri Oct 15 2021 10:20:05 GMT+0000 (temps universel coordonné)

php regex match all

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$str = "The rain in SPAIN falls mainly on the plains.";
$pattern = "/ain/i";
echo preg_match_all($pattern, $str); ?
>

<
/body> <
/html>

