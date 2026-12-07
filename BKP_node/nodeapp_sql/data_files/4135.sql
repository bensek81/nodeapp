4135

Tue Oct 12 2021 11:00:36 GMT+0100 (GMT+01:00)

 sql select merge multiple values

DECLARE @ combinedString VARCHAR(MAX)
SELECT
  @ combinedString = COALESCE(@ combinedString + ', ', '') + column_name
FROM
  table_name
WHERE
  ID = 1234
SELECT
  @ combinedString as StringValue

