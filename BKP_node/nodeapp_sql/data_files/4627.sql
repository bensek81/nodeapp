4627

Tue Oct 12 2021 11:01:27 GMT+0100 (GMT+01:00)

 using mysqli and pdo

$dsn = "mysql:host=localhost;dbname=myDatabase;charset=utf8mb4"; $options = [   PDO::ATTR_EMULATE_PREPARES   => false, // turn off emulation mode for "real" prepared statements   PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, //turn on errors in the form of exceptions   PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, //make the default fetch be an associative array ]; try {   $pdo = new PDO($dsn, "username", "password", $options); } catch (Exception $e) {   error_log($e->getMessage());   exit('Something weird happened'); //something a user can understand } Copy

