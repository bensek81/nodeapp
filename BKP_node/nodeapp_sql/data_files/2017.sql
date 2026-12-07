2017

Tue Oct 12 2021 10:57:00 GMT+0100 (GMT+01:00)

 mysql copy table with new name

CREATE TABLE IF NOT EXISTS new_table LIKE existing_table;
INSERT new_table
SELECT
  *
FROM
  existing_table;

