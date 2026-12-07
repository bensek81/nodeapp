2553

Tue Oct 12 2021 10:57:54 GMT+0100 (GMT+01:00)

 mysqli real connect(): (HY000/1698): Access denied for user 'root'@'localhost'

$ sudo mysql - u root # I had to use "sudo" since is new installation mysql > USE mysql;
mysql >
UPDATE
  user
SET
  plugin = 'mysql_native_password'
WHERE
  User = 'root';
mysql > FLUSH PRIVILEGES;
mysql > exit;
$ service mysql restart $ sudo mysql - u root - p Now you can
add
  a new MySQL user with the username of your choice.mysql > CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';
And finally grant superuser privileges to the user you just created.mysql > GRANT ALL PRIVILEGES ON *.* TO 'newuser' @ 'localhost';
after that go
and edit.env DB_USERNAME = newuser DB_PASSWORD = password ALTER USER 'root' @ 'localhost' IDENTIFIED BY 'mysql';
SELECT
  user,
  authentication_string,
  plugin,
  host
FROM
  mysql.user;
ALTER USER 'root' @ 'localhost' IDENTIFIED WITH mysql_native_password BY 'Current-Root-Password';
FLUSH PRIVILEGES;
$ cfg [ 'Servers' ] [ $ i ] [ 'port' ] = '3307';

