197

Tue Oct 12 2021 10:53:52 GMT+0100 (GMT+01:00)

 SELECT table name FROM user tables;

SELECT
  table_name,
  owner
FROM
  all_tables
ORDER BY
  owner,
  table_name
SELECT
  table_name,
  owner
FROM
  user_tables
ORDER BY
  owner,
  table_name

