4486

Tue Oct 12 2021 11:01:13 GMT+0100 (GMT+01:00)

 test mysql connection

Example (MySQLi Object - Oriented) < ? php $ servername = "localhost";
$ username = "username";
$ password = "password";
/ / Create connection $ conn = new mysqli($ servername, $ username, $ password);
/ / Check connection if ($ conn - > connect_error) { die("Connection failed: ".$ conn - > connect_error);
} echo "Connected successfully";
? > Example (MySQLi Procedural) < ? php $ servername = "localhost";
$ username = "username";
$ password = "password";
/ / Create connection $ conn = mysqli_connect($ servername, $ username, $ password);
/ / Check connection if (! $ conn) { die("Connection failed: ".mysqli_connect_error());
} echo "Connected successfully";
? > Example (PDO) < ? php $ servername = "localhost";
$ username = "username";
$ password = "password";
try { $ conn = new PDO(
  "mysql:host=$servername;dbname=myDB",
  $ username,
  $ password
);
/ /
set
  the PDO error mode to exception $ conn - > setAttribute(PDO:: ATTR_ERRMODE, PDO:: ERRMODE_EXCEPTION);
echo "Connected successfully";
} catch(PDOException $ e) { echo "Connection failed: ".$ e - > getMessage();
} ? >

