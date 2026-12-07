2199

Tue Oct 12 2021 10:57:19 GMT+0100 (GMT+01:00)

 mysql identified by syntax error

# You don 't use IDENTIFIED BY in GRANT queries, it' s used in CREATE USER CREATE USER 'root' @ '%' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'root' @ '%';

