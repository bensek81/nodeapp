20

Fri Oct 15 2021 10:19:53 GMT+0000 (temps universel coordonné)

php class4

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
class Fruit {
    // Properties
    public $name;
    public $color;

    // Methods
    function set_name($name) {
        $this - > name = $name;
    }

    function get_name() {
        return $this - > name;
    }
}

$apple = new Fruit();
var_dump($apple instanceof Fruit); ?
>

<
/body> <
/html>

