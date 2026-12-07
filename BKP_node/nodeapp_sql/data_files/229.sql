229

Tue Oct 12 2021 10:53:56 GMT+0100 (GMT+01:00)

 SQL only show where count is great than 1

SELECT
  COUNT(*)
FROM
  agents
HAVING
  COUNT(*) > 1;
--count is greater than 1

