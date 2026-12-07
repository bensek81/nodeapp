112

Tue Oct 12 2021 09:53:44 GMT+0000 (temps universel coordonné)

 Host '' is not allowed to connect to this MySQL server

CREATE USER 'username'
@ 'localhost'
IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON * .*TO 'username'
@ 'localhost'
WITH GRANT OPTION;
CREATE USER 'username'
@ '%'
IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON * .*TO 'username'
@ '%'
WITH GRANT OPTION;
FLUSH PRIVILEGES;
mysql - u root - p--root password CREATE USER 'username'
@ 'localhost'
IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON * .*TO 'username'
@ 'localhost'
WITH GRANT OPTION;
CREATE USER 'username'
@ '%'
IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON * .*TO 'username'
@ '%'
WITH GRANT OPTION;
FLUSH PRIVILEGES;
EXIT;
GRANT ALL PRIVILEGES ON * .*TO root @my_ip IDENTIFIED BY & lsquo;
root_password & lsquo;
WITH GRANT OPTION;

