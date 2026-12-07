1919

Tue Oct 12 2021 10:56:50 GMT+0100 (GMT+01:00)

 mysql add root password

cd "C:\Program Files\MySQL\MySQL Server 8.0\bin" C: \ Program Files \ MySQL \ MySQL Server 8.0 \ bin > mysql - u root - p Enter password: * * * * * * * * * mysql > ALTER USER 'root' @ 'localhost' IDENTIFIED WITH mysql_native_password BY 'newrootpassword';
Query OK,
0 rows affected (0.10 sec) mysql > exit ALTER USER 'username' IDENTIFIED WITH mysql_native_password BY 'password';

