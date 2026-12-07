==============================
connection a une base avec pdo  
==============================
$servername = "127.0.0.1";
$username = "sea";
$password = "123";
$dbname = "db_test";


try {
  $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
  // set the PDO error mode to exception
  $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

  echo "<br> \"database.php\" Connection to database established successfully <br> <br>";
  
} catch(PDOException $e) {
  echo "<br>" . $e->getMessage();
}  
==============================
52 at  Wed Sep 22 2021 12:25:36 GMT+0100 (GMT+01:00)
==============================
