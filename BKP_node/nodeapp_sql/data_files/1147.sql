1147

Tue Oct 12 2021 10:55:31 GMT+0100 (GMT+01:00)

 grant all privileges mysql

GRANT ALL PRIVILEGES ON database_name.* TO 'username' @ 'localhost';
GRANT ALL PRIVILEGES ON ` db_name `.* TO 'user' @ 'host'
/* The GRANT statement is used to assign full control over specific database by providing all priviledge. Follow below statement for assign priviledge to user */
Syntax: GRANT ALL PRIVILEGES ON database_name.* TO 'username' @ 'localhost';
-- Grants / privileges list SELECT * FROM information_schema.user_privileges; SELECT CONCAT('SHOW GRANTS FOR ''',user,'''@''',host,''';') FROM mysql.user;  -- Grant a user /*  ALL PRIVILEGES  All privileges     CREATE          Create databases and tables     DROP            Drop databases and tables     DELETE          Delete rows from a specific table     INSERT          Insert rows into a specific table     SELECT          Read a database     UPDATE          Update table rows   */ GRANT SELECT, UPDATE ON db_name.table_name TO 'my_user'@'localhost'; GRANT SELECT ON *.* TO 'my_user'@'localhost'; GRANT ALL PRIVILEGES ON db_name.* TO 'my_user'@'localhost';  --Display user grants SHOW GRANTS FOR 'my_user'@'localhost';
/* The GRANT statement is used to assign full control over specific database by providing all priviledge. Follow below statement for assign priviledge to user */
Syntax: GRANT ALL PRIVILEGES ON mydb.* TO 'myuser' @ '%' WITH GRANT OPTION;
/* I hope it will help you. Namaste */
GRANT ALL ON *.* TO 'user' @ 'localhost';
GRANT GRANT OPTION ON *.* TO 'user' @ 'localhost';

