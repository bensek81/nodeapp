2016

Tue Oct 12 2021 10:57:00 GMT+0100 (GMT+01:00)

 mysql copy table to another table

CREATE TABLE new_table
SELECT
  col1,
  col2,
  col3
FROM
  existing_table
WHERE
  conditions;
INSERT INTO
  table2 (st_id, uid, changed, status, assign_status)
SELECT
  st_id,
  from_uid,
  now(),
  'Pending',
  'Assigned'
FROM
  table1

