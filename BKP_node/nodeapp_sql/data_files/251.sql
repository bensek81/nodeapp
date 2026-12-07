251

Tue Oct 12 2021 10:53:58 GMT+0100 (GMT+01:00)

 To count number of rows in SQL table

SELECT
  count(*)
FROM
  information_schema.columns
WHERE
  table_name = 'Your_table_nale';
SELECT
  COUNT(*)
FROM
  dbo.bigTransactionHistory;

