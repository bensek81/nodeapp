3732

Tue Oct 12 2021 10:59:55 GMT+0100 (GMT+01:00)

 sql add two values together

SELECT
  ID,
  SUM(VALUE1 + VALUE2)
FROM
  tableName
GROUP BY
  ID --or simple addition  SELECT 	ID, 	(VALUE1 + VALUE2) as AddedValues FROM tableName

