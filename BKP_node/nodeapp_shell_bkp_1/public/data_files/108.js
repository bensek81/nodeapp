108

Mon Oct 11 2021 22:00:02 GMT+0000 (temps universel coordonné)

 ERROR 1698 (28000): Access denied for user 'root'@'localhost'

>>> sudo mysql - u root - p >>> USE mysql; >>> UPDATE user SET plugin = 'mysql_native_password'
WHERE User = 'root'; >>> FLUSH PRIVILEGES; >>> exit; >>> service mysql restart;
$ sudo mysql - u root # I had to use "sudo"
since is new installation mysql > USE mysql;
mysql > UPDATE user SET plugin = 'mysql_native_password'
WHERE User = 'root';
mysql > FLUSH PRIVILEGES;
mysql > exit;
$ service mysql restart
SET PASSWORD FOR 'bob'
@localhost = PASSWORD("");

