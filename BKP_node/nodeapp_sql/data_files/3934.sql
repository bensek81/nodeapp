3934

Tue Oct 12 2021 11:00:16 GMT+0100 (GMT+01:00)

 sql groub by count

SELECT
  COUNT(DISTINCT program_name) AS Count,
  program_type AS [ Type ]
FROM
  cm_production
WHERE
  push_number = @ push_number
GROUP BY
  program_type
SELECT
  COUNT(Id),
  Country
FROM
  Customer
GROUP BY
  Country

