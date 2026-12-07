11

Fri Oct 15 2021 10:19:52 GMT+0000 (temps universel coordonné)

php array multi2

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
$cars = array(
    array("Volvo", 22, 18),
    array("BMW", 15, 13),
    array("Saab", 5, 2),
    array("Land Rover", 17, 15)
);

for ($row = 0; $row < 4; $row++) {
    echo "<p><b>Row number $row</b></p>";
    echo "<ul>";
    for ($col = 0; $col < 3; $col++) {
        echo "<li>".$cars[$row][$col].
        "</li>";
    }
    echo "</ul>";
} ?
>

<
/body> <
/html>

