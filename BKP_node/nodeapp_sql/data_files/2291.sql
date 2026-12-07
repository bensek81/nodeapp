2291

Tue Oct 12 2021 10:57:28 GMT+0100 (GMT+01:00)

 mysql order by desc null last

SELECT
  *
FROM
  user
ORDER BY
  COALESCE(name, 'zz') DESC

