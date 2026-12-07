19

Fri Oct 15 2021 10:19:53 GMT+0000 (temps universel coordonné)

php class2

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
$banana = new Fruit();
$apple - > set_name('Apple');
$banana - > set_name('Banana');

echo $apple - > get_name();
echo "<br>";
echo $banana - > get_name(); ?
>

<
/body> <
/html>

