179

Tue Oct 12 2021 10:53:50 GMT+0100 (GMT+01:00)

 ORACL SQL DECODE

SELECT
  DECODE (
    t.column_name,
    1,
    'Southlake',
    2,
    'San Francisco',
    3,
    'New Jersey',
    4,
    'Seattle',
    'Non domestic'
  ) new_name
FROM
  table_name t # If warehouse_id is not 1,
  2,
  3,
  or 4,
  then the function returns 'Non domestic'.

