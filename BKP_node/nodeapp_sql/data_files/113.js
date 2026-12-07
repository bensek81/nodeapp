113

Tue Oct 12 2021 09:53:44 GMT+0000 (temps universel coordonné)

 Host '192.168.43.100' is not allowed to connect to this MySQL server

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
UPDATE mysql.user SET host = '%'
WHERE user = 'root';

