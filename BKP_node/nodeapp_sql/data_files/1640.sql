1640

Tue Oct 12 2021 10:56:22 GMT+0100 (GMT+01:00)

 insert into with select but with one which is value

INSERT INTO
  table1 (column1, column2, someInt, someVarChar)
SELECT
  table2.column1,
  table2.column2,
  8,
  'some string etc.'
FROM
  table2
WHERE
  table2.ID = 7;

