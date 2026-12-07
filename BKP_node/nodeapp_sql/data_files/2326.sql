2326

Tue Oct 12 2021 10:57:32 GMT+0100 (GMT+01:00)

 mysql remote connection command line

mysql --host=localhost --user=myname --password mydb
mysql > CREATE USER 'monty' @ 'localhost' IDENTIFIED BY 'some_pass';
mysql > GRANT ALL PRIVILEGES ON *.* TO 'monty' @ 'localhost' - > WITH GRANT OPTION;
mysql > CREATE USER 'monty' @ '%' IDENTIFIED BY 'some_pass';
mysql > GRANT ALL PRIVILEGES ON *.* TO 'monty' @ '%' - > WITH GRANT OPTION;

