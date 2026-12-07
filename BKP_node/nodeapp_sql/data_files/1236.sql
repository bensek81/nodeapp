1236

Tue Oct 12 2021 10:55:40 GMT+0100 (GMT+01:00)

 how to check database engine in mysql

SELECT
  TABLE_NAME,
  ENGINE
FROM
  information_schema.TABLES
where
  TABLE_SCHEMA = 'database';

