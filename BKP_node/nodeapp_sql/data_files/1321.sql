1321

Tue Oct 12 2021 10:55:48 GMT+0100 (GMT+01:00)

 how to delete user in mysql

DROP USER 'jeffrey' @ 'localhost';
DROP USER IF EXISTS 'user' @ '127.0.0.1';
REVOKE ALL PRIVILEGES ON database_name.*
FROM
  'username' @ 'host';
OR DROP USER 'username' @ 'host';
DROP USER 'jeffrey' @ 'localhost';
FOR DELETING USER

