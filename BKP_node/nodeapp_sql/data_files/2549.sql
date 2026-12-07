2549

Tue Oct 12 2021 10:57:53 GMT+0100 (GMT+01:00)

 mysqli connect

< ? php $ enlace = mysqli_connect(
  "127.0.0.1",
  "mi_usuario",
  "mi_contrase&ntilde;a",
  "mi_bd"
);
if (! $ enlace) { echo "Error: No se pudo conectar a MySQL.".PHP_EOL;
echo "errno de depuraci&oacute;n: ".mysqli_connect_errno().PHP_EOL;
echo "error de depuraci&oacute;n: ".mysqli_connect_error().PHP_EOL;
exit;
} echo "&Eacute;xito: Se realiz&oacute; una conexi&oacute;n apropiada a MySQL! La base de datos mi_bd es genial.".PHP_EOL;
echo "Informaci&oacute;n del host: ".mysqli_get_host_info($ enlace).PHP_EOL;
mysqli_close($ enlace);
? > $ mysqli = new mysqli(host, username, password, dbname, port, socket) mysqli_connect(host, username, password, dbname, port, socket) < ? php $ mysqli = new mysqli("localhost", "my_user", "my_password", "my_db");
/ / Check connection if ($ mysqli - > connect_errno) { echo "Failed to connect to MySQL: ".$ mysqli - > connect_error;
exit();
} ? > < ? php;
$ db_handle = mysqli_connect($ db_server_name, $ db_user_name, $ db_password);
? > / / mysqli_connect is an alias of mysqli:: __construct() $ mysqli = new mysqli(
  "host",
  "user",
  "password",
  "database",
  'port',
  'socket'
);

