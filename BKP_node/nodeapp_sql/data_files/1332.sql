1332

Tue Oct 12 2021 10:55:49 GMT+0100 (GMT+01:00)

 how to drop all tables in sql

USE Databasename
SELECT
  'DROP TABLE [' + name + '];'
FROM
  sys.tables BY LOVE EXEC sp_msforeachtable "ALTER TABLE ? NOCHECK CONSTRAINT all" DECLARE @ sql NVARCHAR(max) = ''
SELECT
  @ sql + = ' Drop table ' + QUOTENAME(TABLE_SCHEMA) + '.' + QUOTENAME(TABLE_NAME) + '; '
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_TYPE = 'BASE TABLE' Exec Sp_executesql @ sql
DELETE FROM
  my_table;
-- all rows, needs a COMMIT to validate TUNCATE TABLE my_table;			-- all rows, quicker, no possible roolback

