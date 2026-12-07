2026

Tue Oct 12 2021 10:57:01 GMT+0100 (GMT+01:00)

 mysql count words

SELECT
  description,
  LENGTH(TRIM(description)) - LENGTH(REPLACE(TRIM(description), ' ', '')) + 1
FROM
  test.city

