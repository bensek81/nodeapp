151

Fri Oct 15 2021 10:20:07 GMT+0000 (temps universel coordonné)

php this

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
class Fruit {
    public $name;

    function set_name($name) {
        $this - > name = $name;
    }
}
$apple = new Fruit();
$apple - > set_name("Apple");

echo $apple - > name; ?
>

<
/body> <
/html>

