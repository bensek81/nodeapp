13

Tue Oct 12 2021 10:53:34 GMT+0100 (GMT+01:00)

 1 column values in to 1 single row in sql

DECLARE @ combinedString VARCHAR(MAX)
SELECT
  @ combinedString = COALESCE(@ combinedString + ', ', '') + column_name
FROM
  table_name
WHERE
  ID = 1234
SELECT
  @ combinedString as StringValue

