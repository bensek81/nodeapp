70

Fri Oct 15 2021 10:19:59 GMT+0000 (temps universel coordonné)

php global request

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    form method = "post"
action = "<?php echo $_SERVER['PHP_SELF'];?>" >
    Name: < input type = "text"
name = "fname" >
    <
    input type = "submit" >
    <
    /form>

    <
    ? php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // collect value of input field
    $name = htmlspecialchars($_REQUEST['fname']);
    if (empty($name)) {
        echo "Name is empty";
    } else {
        echo $name;
    }
} ?
>

<
/body> <
/html>

