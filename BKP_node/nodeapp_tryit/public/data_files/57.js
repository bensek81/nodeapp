57

Fri Oct 15 2021 10:19:57 GMT+0000 (temps universel coordonné)

php filter5

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$ip = "127.0.0.1";

if (!filter_var($ip, FILTER_VALIDATE_IP) === false) {
    echo("$ip is a valid IP address");
} else {
    echo("$ip is not a valid IP address");
} ?
>

<
/body> <
/html>

