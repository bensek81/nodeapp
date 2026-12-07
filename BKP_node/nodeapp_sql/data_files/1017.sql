1017

Tue Oct 12 2021 10:55:17 GMT+0100 (GMT+01:00)

 find logged in users mysql

SELECT
  SUBSTRING_INDEX(host, ':', 1) AS host_short,
  GROUP_CONCAT(DISTINCT user) AS users,
  COUNT(*) AS threads
FROM
  information_schema.processlist
GROUP BY
  host_short
ORDER BY
  COUNT(*),
  host_short;

