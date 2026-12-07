565

Tue Oct 12 2021 10:54:31 GMT+0100 (GMT+01:00)

 connect to Remote MySQL server

mysql --host=localhost --user=myname --password mydb
mysql > CREATE USER 'monty' @ 'localhost' IDENTIFIED BY 'some_pass';
mysql > GRANT ALL PRIVILEGES ON *.* TO 'monty' @ 'localhost' - > WITH GRANT OPTION;
mysql > CREATE USER 'monty' @ '%' IDENTIFIED BY 'some_pass';
mysql > GRANT ALL PRIVILEGES ON *.* TO 'monty' @ '%' - > WITH GRANT OPTION;
GRANT ALL PRIVILEGES ON *.* TO 'username' @ 'localhost' IDENTIFIED BY 'password';

