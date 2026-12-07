59

Fri Oct 15 2021 10:19:58 GMT+0000 (temps universel coordonné)

php filter7

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$url = "https://www.w3schools.com";

// Remove all illegal characters from a url
$url = filter_var($url, FILTER_SANITIZE_URL);

// Validate url
if (!filter_var($url, FILTER_VALIDATE_URL) === false) {
    echo("$url is a valid URL");
} else {
    echo("$url is not a valid URL");
} ?
>

<
/body> <
/html>

