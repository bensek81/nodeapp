86

Tue Oct 12 2021 09:53:41 GMT+0000 (temps universel coordonné)

 ER NOT SUPPORTED AUTH MODE: Client does not support authentication protocol requested by server; consider upgrading MySQL client vs code

npm install mysql2
A possible workaround is to alter the type of user account to use the old authentication plugin: ALTER USER 'root'
@ 'localhost'
IDENTIFIED WITH mysql_native_password BY 'MyNewPass';
Or create a different one that uses that same plugin: CREATE USER 'foo'
@ 'localhost'
IDENTIFIED WITH mysql_native_password BY 'bar';
const mysql = require("mysql2")
import mysql from "mysql2";

