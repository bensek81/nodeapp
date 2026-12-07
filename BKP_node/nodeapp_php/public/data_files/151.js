151

Tue Oct 12 2021 10:12:16 GMT+0000 (temps universel coordonné)

 How do I check if a string contains a specific word?

$a = 'Hello world?';
if (strpos($a, 'Hello') !== false) { //PAY ATTENTION TO !==, not !=     echo 'true'; } if (stripos($a, 'HELLO') !== false) { //Case insensitive     echo 'true'; }
    $result = strpos("haystack", "needle");
    if ($result != false) { // text found }

