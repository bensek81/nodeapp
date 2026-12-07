2177

Tue Oct 12 2021 10:57:17 GMT+0100 (GMT+01:00)

 mysql get table size

SELECT
  TABLE_NAME AS ` Table `,
  ROUND((DATA_LENGTH + INDEX_LENGTH) / 1024 / 1024) AS ` Size (MB) `
FROM
  information_schema.TABLES
WHERE
  TABLE_SCHEMA = "bookstore"
ORDER BY
  (DATA_LENGTH + INDEX_LENGTH) DESC;
SELECT
  pg_size_pretty(pg_total_relation_size('tablename'));
(postgres)

