3943

Tue Oct 12 2021 11:00:17 GMT+0100 (GMT+01:00)

 sql how to duplicate a table

CREATE TABLE new_table LIKE original_table;
INSERT INTO
  new_table
SELECT
  *
FROM
  original_table;

