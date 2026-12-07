29

Fri Oct 15 2021 10:19:54 GMT+0000 (temps universel coordonné)

php constructor

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
class Fruit {
    public $name;
    public $color;

    function __construct($name) {
        $this - > name = $name;
    }

    function get_name() {
        return $this - > name;
    }
}

$apple = new Fruit("Apple");
echo $apple - > get_name(); ?
>

<
/body> <
/html>

