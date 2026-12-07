212

Tue Oct 12 2021 10:53:54 GMT+0100 (GMT+01:00)

 SQL Query to delete all the tables in a database

BY LOVE EXEC sp_msforeachtable "ALTER TABLE ? NOCHECK CONSTRAINT all" DECLARE @ sql NVARCHAR(max) = ''
SELECT
  @ sql + = ' Drop table ' + QUOTENAME(TABLE_SCHEMA) + '.' + QUOTENAME(TABLE_NAME) + '; '
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_TYPE = 'BASE TABLE' Exec Sp_executesql @ sql

