4334

Tue Oct 12 2021 11:00:56 GMT+0100 (GMT+01:00)

 sql update with statement

--update query example  UPDATE table_name  SET column1 = value1, column2 = value2, ...  WHERE condition;
UPDATE
  table_name
SET
  column1 = value1,
  column2 = value2....,
  columnN = valueN
WHERE
  [ condition ];
UPDATE
  mytable t -- Update using WITH statement SET value3 = (     WITH comp AS (         SELECT id, value1         FROM mytable t         WHERE value2 > 10     )     SELECT c.value1     FROM comp c     WHERE c.id = t.id );

