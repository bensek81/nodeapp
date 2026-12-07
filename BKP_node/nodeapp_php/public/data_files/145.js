145

Tue Oct 12 2021 10:12:16 GMT+0000 (temps universel coordonné)

 Get the current page address

$actual_link = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http").
"://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]";

