76

Tue Oct 12 2021 10:12:09 GMT+0000 (temps universel coordonné)

 Check if a String Contains a Substring in PHP

$myString = 'Hello Bob how are you?';
if (strpos($myString, 'Bob') !== false) {
    echo "My string contains Bob";
}
$a = 'How are you?';
if (strpos($a, 'are') !== false) {
    echo 'true';
}
phpCopy < ? php $mystring = "This is a PHP program.";
if (strpos($mystring, "program.") !== false) {
    echo("True");
} ? >
phpCopy < ? php $mystring = "This is a php program.";
$search = "a";
if (preg_match("/{$search}/i", $mystring)) {
    echo "True";
} else {
    echo("False");
} ? >
phpCopy < ? php $mystring = "This is a PHP program.";
if (strpos($mystring, "PHP", 13) !== false) {
    echo("True");
} else {
    echo("False");
} ? >

