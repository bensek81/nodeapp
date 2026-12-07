407

Tue Oct 12 2021 10:54:15 GMT+0100 (GMT+01:00)

 backup a table in sql

CREATE TABLE backup_table
SELECT
  *
FROM
  table_to_be_backed_up;

