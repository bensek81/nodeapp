4525

Tue Oct 12 2021 11:01:17 GMT+0100 (GMT+01:00)

 truncate table

TRUNCATE TABLE ` fourniture ` TRUNCATE TABLE table_name;
TRUNCATE TABLE table;
SELECT
  Concat(
    'TRUNCATE TABLE ',
    table_schema,
    '.',
    TABLE_NAME,
    ';'
  )
FROM
  INFORMATION_SCHEMA.TABLES
where
  table_schema in ('db1_name', 'db2_name');

