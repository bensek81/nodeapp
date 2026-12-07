3366

Tue Oct 12 2021 10:59:18 GMT+0100 (GMT+01:00)

 psql datetime grather than

SELECT
  *
FROM
  table
WHERE
  update_date >= '2013-05-03':: date
  AND update_date < ('2013-05-03':: date + '1 day':: interval);

