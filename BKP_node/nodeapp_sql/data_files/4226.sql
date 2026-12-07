4226

Tue Oct 12 2021 11:00:45 GMT+0100 (GMT+01:00)

 sql server loop over query

DECLARE @ id INT DECLARE @ name NVARCHAR(100) DECLARE @ getid CURSOR
SET
  @ getid = CURSOR FOR
SELECT
  table.id,
  table.name
FROM
  table OPEN @ getid
FETCH NEXT
FROM
  @ getid INTO @ id,
  @ name WHILE @ @ FETCH_STATUS = 0 BEGIN EXEC stored_proc @ varName = @ id,
  @ otherVarName = 'test',
  @ varForName = @ name
FETCH NEXT
FROM
  @ getid INTO @ id,
  @ name
END CLOSE @ getid DEALLOCATE @ getid

