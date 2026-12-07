497

Tue Oct 12 2021 10:54:24 GMT+0100 (GMT+01:00)

 change varchar length mysql

ALTER TABLE
  emp MODIFY COLUMN name VARCHAR(100);
SELECT
  length('abcd')
FROM
  DUAL;
-- Oracle SELECT length('abcd');					-- MySql SELECT len('abcd');						-- SQL Server

