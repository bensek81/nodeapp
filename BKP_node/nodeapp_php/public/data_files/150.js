150

Tue Oct 12 2021 10:12:16 GMT+0000 (temps universel coordonné)

 How can I prevent SQL injection in PHP?

//Connect $unsafe_variable = $_POST["user-input"]; $safe_variable = mysql_real_escape_string($unsafe_variable);  mysql_query("INSERT INTO table (column) VALUES ('" . $safe_variable . "')"); //Disconnect

