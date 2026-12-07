8

Fri Oct 15 2021 10:19:52 GMT+0000 (temps universel coordonné)

php array ksort

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$age = array("Peter" => "35", "Ben" => "37", "Joe" => "43");
ksort($age);

foreach($age as $x => $x_value) {
        echo "Key=".$x.
        ", Value=".$x_value;
        echo "<br>";
    } ?
    >

    <
    /body> <
    /html>

