75

Fri Oct 15 2021 10:19:59 GMT+0000 (temps universel coordonné)

php inheritance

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
    public
    function __construct($name, $color) {
        $this - > name = $name;
        $this - > color = $color;
    }
    public
    function intro() {
        echo "The fruit is {$this->name} and the color is {$this->color}.";
    }
}

// Strawberry is inherited from Fruit
class Strawberry extends Fruit {
    public
    function message() {
        echo "Am I a fruit or a berry? ";
    }
}

$strawberry = new Strawberry("Strawberry", "red");
$strawberry - > message();
$strawberry - > intro(); ?
>

<
/body> <
/html>

