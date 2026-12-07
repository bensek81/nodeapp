133

Fri Oct 15 2021 10:20:05 GMT+0000 (temps universel coordonné)

php oper ternary

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
// if empty($user) = TRUE, set $status = "anonymous"
echo $status = (empty($user)) ? "anonymous" : "logged in";
echo("<br>");

$user = "John Doe";
// if empty($user) = FALSE, set $status = "logged in"
echo $status = (empty($user)) ? "anonymous" : "logged in"; ?
>

<
/body> <
/html>

