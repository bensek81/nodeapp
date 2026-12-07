4014

Tue Oct 12 2021 11:00:24 GMT+0100 (GMT+01:00)

 sql myisam vs innodb

SELECT
  TABLE_NAME,
  ENGINE
FROM
  information_schema.TABLES
WHERE
  TABLE_SCHEMA = 'database'
  and ENGINE = 'myISAM'

