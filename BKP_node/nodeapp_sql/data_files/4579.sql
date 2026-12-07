4579

Tue Oct 12 2021 11:01:22 GMT+0100 (GMT+01:00)

 update from select join

UPDATE
  first_table ft
  JOIN second_table st ON st.some_id = ft.some_id
  JOIN third_table tt ON tt.some_id = st.some_id.....SET ft.some_column = some_value
WHERE
  ft.some_column = 123456
  AND st.some_column = 123456
UPDATE
  t1
SET
  t1.COL1 = t2.COL1,
  t1.COL2 = t2.COL2
FROM
  MY_TABLE AS t1
  JOIN MY_OTHER_TABLE AS t2 ON t1.COLID = t2.ID
WHERE
  t1.COL3 = 'OK';

