113

Tue Oct 12 2021 10:53:44 GMT+0100 (GMT+01:00)

 Host '192.168.43.100' is not allowed to connect to this MySQL server

CREATE USER 'username' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'username' @ 'localhost' WITH GRANT OPTION;
CREATE USER 'username' @ '%' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'username' @ '%' WITH GRANT OPTION;
FLUSH PRIVILEGES;
UPDATE
  mysql.user
SET
  host = '%'
WHERE
  user = 'root';

