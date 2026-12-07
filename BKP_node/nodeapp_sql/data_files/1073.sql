1073

Tue Oct 12 2021 10:55:23 GMT+0100 (GMT+01:00)

 get all columns from table sql

/*Get all columns from a table (sql server)*/
SELECT
  *
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_NAME = 'table name';
/* To retreive the column names of table using sql */
SELECT
  COLUMN_NAME.FROM INFORMATION_SCHEMA.COLUMNS.WHERE TABLE_NAME = 'Your Table Name'
SELECT
  TABLE_NAME
FROM
  INFORMATION_SCHEMA.TABLES

