1367

Tue Oct 12 2021 10:55:52 GMT+0100 (GMT+01:00)

 how to get data between a last week in mysql

SELECT
  id
FROM
  tbl
WHERE
  date >= curdate() - INTERVAL DAYOFWEEK(curdate()) + 6 DAY
  AND date < curdate() - INTERVAL DAYOFWEEK(curdate()) -1 DAY

