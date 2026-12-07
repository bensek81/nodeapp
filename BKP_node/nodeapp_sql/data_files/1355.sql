1355

Tue Oct 12 2021 10:55:51 GMT+0100 (GMT+01:00)

 how to find table lock and row lock in mysql

SHOW OPEN TABLES
WHERE
  ` Table ` LIKE '%[TABLE_NAME]%'
  AND ` Database ` LIKE '[DBNAME]'
  AND In_use > 0;

