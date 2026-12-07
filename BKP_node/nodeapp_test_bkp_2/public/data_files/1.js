1

Sat Oct 16 2021 23:00:08 GMT+0000 (temps universel coordonné)

Comment créer un nouvel utilisateur et octroyer des autorisations dans MySQL                        

sudo mysql - uroot - p CREATE USER 'newuser'
@ 'localhost'
IDENTIFIED BY 'password';

GRANT ALL PRIVILEGES ON * .*TO 'newuser'
@ 'localhost';
FLUSH PRIVILEGES;

                        