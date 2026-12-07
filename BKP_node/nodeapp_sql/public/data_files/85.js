85

Tue Oct 12 2021 09:53:41 GMT+0000 (temps universel coordonné)

 ER NOT SUPPORTED AUTH MODE: Client does not support authentication protocol requested by server; consider upgrading MySQL client

$ mysql - u root - p Enter password: (enter your root password) mysql > ALTER USER 'root'
@ 'localhost'
IDENTIFIED WITH mysql_native_password BY 'your_new_password';
mysql > FLUSH PRIVILEGES;
mysql > quit
npm install mysql2
#SQLTools - VSCode err: ER_NOT_SUPPORTED_AUTH_MODE: Client does not support authentication protocol requested by server;
consider upgrading MariaDB client sudo mysql - u root MariaDB[(none)] > update mysql.user set password = password('<yourpassword>') where user = 'root';
MariaDB[(none)] > flush privileges;
-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- - sudo mysql - u root - p Enter password: ** ** ** * select user, host, password, plugin from mysql.user;
output: + -- -- -- + -- -- -- -- -- - + -- -- -- -- -- -- -- -- -- -- -- -- + -- -- -- -- -- -- - + | user | host | password | plugin | + -- -- -- + -- -- -- -- -- - + -- -- -- -- -- -- -- -- -- -- -- -- + -- -- -- -- -- -- - + | root | localhost | ** ** ** ** ** ** ** ** * | unix_socket | | root | e320 | ** ** ** ** ** ** ** ** * | unix_socket | | root | 127.0 .0 .1 | ** ** ** ** ** ** ** ** * | unix_socket | | root | ::1 | ** ** ** ** ** ** ** ** * | unix_socket | + -- -- -- + -- -- -- -- -- - + -- -- -- -- -- -- -- -- -- -- -- -- + -- -- -- -- -- -- - + -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- - sudo mysql - u root - p Enter password: ** ** ** * update mysql.user set plugin = ''
where user = 'root';
flush privileges;
A possible workaround is to alter the type of user account to use the old authentication plugin: ALTER USER 'root'
@ 'localhost'
IDENTIFIED WITH mysql_native_password BY 'MyNewPass';
Or create a different one that uses that same plugin: CREATE USER 'foo'
@ 'localhost'
IDENTIFIED WITH mysql_native_password BY 'bar';
const mysql = require("mysql2")
import mysql from "mysql2";

