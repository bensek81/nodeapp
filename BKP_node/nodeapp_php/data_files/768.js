768

Tue Oct 12 2021 10:13:17 GMT+0000 (temps universel coordonné)

 contains php

$myString = 'Hello Bob how are you?';
if (strpos($myString, 'Bob') !== false) {
    echo "My string contains Bob";
}
$string = 'The lazy fox jumped over the fence';
if (str_contains($string, 'lazy')) {
    echo "The string 'lazy' was found in the string\n";
}
$a = 'How are you?';
if (strpos($a, 'are') !== false) {
    echo 'true';
} <
? php $string = 'The lazy fox jumped over the fence';
if (str_contains($string, '')) {
    echo "Checking the existence of an empty string will always return true";
}
if (str_contains($string, 'lazy')) {
    echo "The string 'lazy' was found in the string\n";
}
if (str_contains($string, 'Lazy')) {
    echo 'The string "Lazy" was found in the string';
} else {
    echo '"Lazy" was not found because the case does not match';
}
# Checking the existence of the empty string will always
return true # The string 'lazy'
was found in the string # "Lazy"
was not found because the
case does not match
$a = 'Hello world?';
if (strpos($a, 'Hello') !== false) { //PAY ATTENTION TO !==, not !=     echo 'true'; } if (stripos($a, 'HELLO') !== false) { //Case insensitive     echo 'true'; }
    if (strpos($a, 'are') !== false) {
        echo 'true';
    }

