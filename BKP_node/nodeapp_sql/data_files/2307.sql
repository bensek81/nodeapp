2307

Tue Oct 12 2021 10:57:30 GMT+0100 (GMT+01:00)

 mysql privileges

CREATE USER 'user' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'user' @ 'localhost';
FLUSH PRIVILEGES;
CREATE USER 'norris' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON dbTest.* To 'user' @ 'hostname' IDENTIFIED BY 'password';
/* The GRANT statement is used to assign full control over specific database by providing all priviledge. Follow below statement for assign priviledge to user */
Syntax: GRANT ALL PRIVILEGES ON database_name.* TO 'username' @ 'localhost';
-- Grants / privileges list SELECT * FROM information_schema.user_privileges; SELECT CONCAT('SHOW GRANTS FOR ''',user,'''@''',host,''';') FROM mysql.user;  -- Grant a user /*  ALL PRIVILEGES  All privileges     CREATE          Create databases and tables     DROP            Drop databases and tables     DELETE          Delete rows from a specific table     INSERT          Insert rows into a specific table     SELECT          Read a database     UPDATE          Update table rows   */ GRANT SELECT, UPDATE ON db_name.table_name TO 'my_user'@'localhost'; GRANT SELECT ON *.* TO 'my_user'@'localhost'; GRANT ALL PRIVILEGES ON db_name.* TO 'my_user'@'localhost';  --Display user grants SHOW GRANTS FOR 'my_user'@'localhost';
create user admin @ localhost identified by 'admin123';

