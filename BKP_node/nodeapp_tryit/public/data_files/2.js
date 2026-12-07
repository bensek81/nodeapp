2

Fri Oct 15 2021 10:19:51 GMT+0000 (temps universel coordonné)

php abstract

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
// Parent class
abstract class Car {
    public $name;
    public
    function __construct($name) {
        $this - > name = $name;
    }
    abstract public
    function intro(): string;
}

// Child classes
class Audi extends Car {
    public
    function intro(): string {
        return "Choose German quality! I'm an $this->name!";
    }
}

class Volvo extends Car {
    public
    function intro(): string {
        return "Proud to be Swedish! I'm a $this->name!";
    }
}

class Citroen extends Car {
    public
    function intro(): string {
        return "French extravagance! I'm a $this->name!";
    }
}

// Create objects from the child classes
$audi = new audi("Audi");
echo $audi - > intro();
echo "<br>";

$volvo = new volvo("Volvo");
echo $volvo - > intro();
echo "<br>";

$citroen = new citroen("Citroen");
echo $citroen - > intro(); ?
>

<
/body> <
/html>

