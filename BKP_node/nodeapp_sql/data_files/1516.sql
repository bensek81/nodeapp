1516

Tue Oct 12 2021 10:56:10 GMT+0100 (GMT+01:00)

 how to switch user in mysql

Mysql user switch [ madegow @ fedora20 ~ ] $ mysql - u root - p Enter password:...MariaDB [ (none) ] >
select
  user() - >;
+ ----------------+ | user()         | +----------------+ | root@localhost | +----------------+ 1 row in set (0.00 sec)  MariaDB [(none)]> system mysql -u madegow -p Enter password:  ... MariaDB [(none)]> select user(); +-------------------+ | user()            | +-------------------+ | madegow@localhost|

