44

Fri Oct 15 2021 10:19:56 GMT+0000 (temps universel coordonné)

php date8

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$d1 = strtotime("July 04");
$d2 = ceil(($d1 - time()) / 60 / 60 / 24);
echo "There are ".$d2.
" days until 4th of July."; ?
>

<
/body> <
/html>

