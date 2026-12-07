5

Tue Oct 12 2021 10:12:01 GMT+0000 (temps universel coordonné)

 $conn php

< ? php $servername = "localhost";
$username = "username";
$password = "password";
$dbname = "myDB"; // Create connection $conn= mysqli_connect($servername,$username,$password,$dbname); // Check connection if (!$conn) {   die("Connection failed: " . mysqli_connect_error()); } echo "Connected Successfully."; ?>
$servername = "localhost";
$username = "username";
$password = "password"; // Create connection $conn = new mysqli($servername, $username, $password);  // Check connection if ($conn->connect_error) {     die("Connection failed: " . $conn->connect_error); } echo "Connected successfully";   Simplified  $conn = mysqli_connect('localhost', 'username', 'password'); $database = mysqli_select_db($conn, 'database');
<
? php $user = "username";
$pass = "password";
$host = "host";
$dbdb = "database";
$conn = new mysqli($host, $user, $pass, $dbdb);
if ($conn - > connect_error) {
    die("Connection failed: ".$conn - > connect_error);
} ? >

