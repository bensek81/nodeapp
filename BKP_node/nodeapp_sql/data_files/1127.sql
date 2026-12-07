1127

Tue Oct 12 2021 10:55:29 GMT+0100 (GMT+01:00)

 get table column names sql ssms

SELECT
  COLUMN_NAME
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_NAME = 'Your Table Name'
ORDER BY
  COLUMN_NAME -- IS_NULLABLE returns yes or no depending on null or not null

