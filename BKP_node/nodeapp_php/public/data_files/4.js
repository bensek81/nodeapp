4

Tue Oct 12 2021 10:12:00 GMT+0000 (temps universel coordonné)

 $ server 'remote addr' not working properly

if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
    $ip_address = $_SERVER['HTTP_X_FORWARDED_FOR'];
} else {
    $ip_address = $_SERVER['REMOTE_ADDR'];
}

