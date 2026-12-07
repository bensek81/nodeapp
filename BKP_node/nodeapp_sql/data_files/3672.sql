3672

Tue Oct 12 2021 10:59:49 GMT+0100 (GMT+01:00)

 show indexes mysql

SHOW INDEX
FROM
  yourtable;
SHOW INDEXES
FROM
  table_name;
SELECT
  tablename,
  indexname,
  indexdef
FROM
  pg_indexes
WHERE
  schemaname = 'yourschema'
  and tablename = 'yourtable'
ORDER BY
  tablename,
  indexname;
(POSTRGRESQL)

