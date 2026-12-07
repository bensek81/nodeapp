3973

Tue Oct 12 2021 11:00:20 GMT+0100 (GMT+01:00)

 sql join on a subquery

SELECT
  *
FROM
  (
    SELECT
...FROM...
  ) q1
  INNER JOIN (
    SELECT
...FROM...
  ) q2 ON q1.colname = q2.colname

