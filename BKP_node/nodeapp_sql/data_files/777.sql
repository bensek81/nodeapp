777

Tue Oct 12 2021 10:54:53 GMT+0100 (GMT+01:00)

 date trunc postgres

SELECT
  *
FROM
  table
WHERE
  update_date >= '2013-05-03':: date
  AND update_date < ('2013-05-03':: date + '1 day':: interval);
SELECT
  DATE_TRUNC('hour', TIMESTAMP '2017-03-17 02:09:30');
select
  now() - INTERVAL '1 YEAR';

