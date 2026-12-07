612

Tue Oct 12 2021 10:54:36 GMT+0100 (GMT+01:00)

 copy table db

USE database;
CREATE TABLE newTable LIKE oldTable;
INSERT INTO
  newTable
SELECT
  *
FROM
  oldTable;

