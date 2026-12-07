2629

Tue Oct 12 2021 10:58:01 GMT+0100 (GMT+01:00)

 oracle all tables

SELECT
  *
FROM
  USER_TABLES;
-- Tables from connected schema SELECT * FROM ALL_TABLES;		-- Tables available to connected schema 	SELECT * FROM ALL_TABLES WHERE OWNER = 'SCHEMA_NAME'; 	SELECT * FROM ALL_TABLES WHERE TABLE_NAME = 'TABLE_NAME'; SELECT * FROM DBA_TABLES;		-- All database Tables
SELECT
  *
FROM
  ALL_TABLES;
SELECT
  table_name,
  owner
FROM
  all_tables
ORDER BY
  owner,
  table_name
SELECT
  *
FROM
  USER_TABLES;
-- Tables from connected schema SELECT * FROM ALL_TABLES;		-- Tables available to connected schema 	SELECT * FROM ALL_TABLES WHERE OWNER = 'SCHEMA_NAME'; 	SELECT * FROM ALL_TABLES WHERE TABLES_NAME = 'TABLE_NAME'; SELECT * FROM DBA_TABLES;		-- All Tables
-- NOTE: for Oracle ONLY  select *  from all_tables;

