3030

Tue Oct 12 2021 10:58:43 GMT+0100 (GMT+01:00)

 oracle user tables

SELECT
  *
FROM
  USER_TABLES;
-- Tables from connected schema SELECT * FROM ALL_TABLES;		-- Tables available to connected schema 	SELECT * FROM ALL_TABLES WHERE OWNER = 'SCHEMA_NAME'; 	SELECT * FROM ALL_TABLES WHERE TABLES_NAME = 'TABLE_NAME'; SELECT * FROM DBA_TABLES;		-- All Tables

