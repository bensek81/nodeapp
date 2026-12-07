2178

Tue Oct 12 2021 10:57:17 GMT+0100 (GMT+01:00)

 mysql get time from datetime

SELECT
  date_format(datecol, '%H:%i:%s') as 'time'
FROM
  table;
-- eg. 10:33:10
WHERE
  DATE(datetime) = '2009-10-20' SECOND(created_at)

