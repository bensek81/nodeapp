152

Fri Oct 15 2021 10:20:07 GMT+0000 (temps universel coordonné)

php trait

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    ? php
trait message1 {
    public
    function msg1() {
        echo "OOP is fun! ";
    }
}

class Welcome {
    use message1;
}

$obj = new Welcome();
$obj - > msg1(); ?
>

<
/body> <
/html>

