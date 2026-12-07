72

Tue Oct 12 2021 10:12:09 GMT+0000 (temps universel coordonné)

 Capitalize in php

//string to all uppercase $string = "String with Mixed use of Uppercase and Lowercase"; //php string to uppercase $string = strtoupper($string); // = "STRING WITH MIXED USE OF UPPERCASE AND LOWERCASE"
<
? php $foo = 'hello world!';
$foo = ucfirst($foo); // Hello world!  $bar = 'HELLO WORLD!'; $bar = ucfirst($bar);             // HELLO WORLD! $bar = ucfirst(strtolower($bar)); // Hello world! ?> // string manipulation function  
<
? php /* Convert the first character of "hello" to uppercase:  */ echo ucfirst("hello samy!"); //output : Hello samy! ?>
$lowercase = "this is lower case";
$uppercase = strtoupper($lowercase);
echo $uppercase; <
? php echo strtoupper("Hello WORLD!"); ? >
<
? php $foo = 'bonjour tout le monde!';
$foo = ucfirst($foo); // Bonjour tout le monde!  $bar = 'BONJOUR TOUT LE MONDE!'; $bar = ucfirst($bar);             // BONJOUR TOUT LE MONDE! $bar = ucfirst(strtolower($bar)); // Bonjour tout le monde! ?>

