4156

Tue Oct 12 2021 11:00:38 GMT+0100 (GMT+01:00)

 sql server: select column values as comma separated string

DECLARE @ SQL AS VARCHAR(8000)
SELECT
  @ SQL = ISNULL(@ SQL + ',', '') + ColumnName
FROM
  TableName
SELECT
  @ SQL

