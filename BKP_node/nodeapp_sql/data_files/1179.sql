1179

Tue Oct 12 2021 10:55:34 GMT+0100 (GMT+01:00)

 host 127.0 0.1 is not allowed to connect to this mysql server

UPDATE
  mysql.user
SET
  host = '%'
WHERE
  user = 'root';
mysql - u root - p -- root password      CREATE USER 'username'@'localhost' IDENTIFIED BY 'password';      GRANT ALL PRIVILEGES ON *.* TO 'username'@'localhost' WITH GRANT OPTION;      CREATE USER 'username'@'%' IDENTIFIED BY 'password';      GRANT ALL PRIVILEGES ON *.* TO 'username'@'%' WITH GRANT OPTION;      FLUSH PRIVILEGES;      EXIT;

