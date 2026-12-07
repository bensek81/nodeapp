1128

Tue Oct 12 2021 10:55:29 GMT+0100 (GMT+01:00)

 get table columns from sql

SELECT
  *
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_NAME = N 'Customers' -- INFORMATION_SCHEMA is an ANSI-standard (American National Standard Institute) set of read-only views which provide information about all of the tables, views, columns, and procedures in a database -- "N" defines the subsequent string (the string after the N) as being in unicode

