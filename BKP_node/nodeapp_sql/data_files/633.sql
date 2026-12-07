633

Tue Oct 12 2021 10:54:38 GMT+0100 (GMT+01:00)

 count of tables in database mysql

SELECT
  count(*)
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_SCHEMA = 'database_name'

