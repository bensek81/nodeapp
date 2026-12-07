2186

Tue Oct 12 2021 10:57:18 GMT+0100 (GMT+01:00)

 mysql grant all privileges to user from any host

GRANT ALL PRIVILEGES ON database_name.* TO 'username' @ 'localhost';
/* The GRANT statement is used to assign full control over specific database by providing all priviledge. Follow below statement for assign priviledge to user */
Syntax: GRANT ALL PRIVILEGES ON mydb.* TO 'myuser' @ '%' WITH GRANT OPTION;
/* I hope it will help you. Namaste */

