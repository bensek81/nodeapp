2337

Tue Oct 12 2021 10:57:33 GMT+0100 (GMT+01:00)

 mysql remove user privileges

DROP USER 'jeffrey' @ 'localhost';
REVOKE ALL ON dbname.*
FROM
  'username' @ 'localhost';
DROP USER IF EXISTS 'user' @ '127.0.0.1';
REVOKE ALL PRIVILEGES ON database_name.*
FROM
  'username' @ 'host';
OR DROP USER 'username' @ 'host';
DROP USER 'jeffrey' @ 'localhost';
FOR DELETING USER

