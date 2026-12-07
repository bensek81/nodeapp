65

Tue Oct 12 2021 10:12:08 GMT+0000 (temps universel coordonné)

 CURL : Get elements by class name

function getUrl($url) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, TRUE);
    $response = curl_exec($ch);
    curl_close($ch);
    return $response;
}

