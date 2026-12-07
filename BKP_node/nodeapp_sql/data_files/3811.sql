3811

Tue Oct 12 2021 11:00:03 GMT+0100 (GMT+01:00)

 sql count(*)

SELECT
  count(*)
FROM
  information_schema.columns
WHERE
  table_name = 'Your_table_nale';
/*COUNT(column_name) will return the number of rows from the column  that are not NULL*/
SELECT
  COUNT(column_name)
FROM
  table_name;
/*COUNT(*) will return the number of rows from the table*/
SELECT
  COUNT(*)
FROM
  table_name;
SELECT
  COUNT(*)
FROM
  dbo.bigTransactionHistory;
SELECT
  COUNT(column_name)
FROM
  table_name
WHERE
  condition;

