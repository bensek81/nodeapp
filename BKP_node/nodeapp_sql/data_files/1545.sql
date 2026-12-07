1545

Tue Oct 12 2021 10:56:13 GMT+0100 (GMT+01:00)

 how to view created temporary tables in mysql

CREATE TEMPORARY TABLE new_tbl
SELECT
  *
FROM
  orig_tbl
LIMIT
  0;
SHOW TABLES
FROM
  INFORMATION_SCHEMA LIKE 'INNODB_TEMP%';

