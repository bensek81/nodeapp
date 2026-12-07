4326

Tue Oct 12 2021 11:00:55 GMT+0100 (GMT+01:00)

 sql update from select

--update query example  UPDATE table_name  SET column1 = value1, column2 = value2, ...  WHERE condition;
UPDATE
  YourTable
SET
  Col1 = OtherTable.Col1,
  Col2 = OtherTable.Col2
FROM
  (
    SELECT
      ID,
      Col1,
      Col2
    FROM
      other_table
  ) AS OtherTable
WHERE
  OtherTable.ID = YourTable.ID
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
--the simplest way of doing this  UPDATE     table_to_update,     table_info SET     table_to_update.col1 = table_info.col1,     table_to_update.col2 = table_info.col2  WHERE     table_to_update.ID = table_info.ID

