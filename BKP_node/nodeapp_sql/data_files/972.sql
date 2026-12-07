972

Tue Oct 12 2021 10:55:13 GMT+0100 (GMT+01:00)

 error code 1055

SELECT
  name,
  ANY_VALUE(address),
  MAX(age)
FROM
  t
GROUP BY
  name;

