46

Fri Oct 15 2021 10:19:56 GMT+0000 (temps universel coordonné)

php destructor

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

    function __destruct() {
        echo "The fruit is {$this->name}.";
    }
}

$apple = new Fruit("Apple"); ?
>

<
/body> <
/html>

