631

Tue Oct 12 2021 10:54:38 GMT+0100 (GMT+01:00)

 count mysql server db tables

SELECT
  count(*)
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_SCHEMA = 'yourDatabaseName';

