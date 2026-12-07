3585

Tue Oct 12 2021 10:59:40 GMT+0100 (GMT+01:00)

 select if then postgresql

SELECT
  field1,
  field2,
  CASE
    WHEN field1 > 0 THEN field2 / field1
    ELSE 0
  END AS field3
FROM
  test

