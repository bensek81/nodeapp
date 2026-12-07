152

Tue Oct 12 2021 10:12:17 GMT+0000 (temps universel coordonné)

 How do I check if a string contains a specific word php

$myString = 'Hello Bob how are you?';
if (strpos($myString, 'Bob') !== false) {
    echo "My string contains Bob";
}
$a = 'How are you?';
if (strpos($a, 'are') !== false) {
    echo 'true';
}
$result = strpos("haystack", "needle");
if ($result != false) { // text found }
    // this method is new with PHP 8 and above $haystack = "Damn, I wonder if this string contains a comma."; if (str_contains($haystack, ",")) { 	echo "There is a comma!!"; }

