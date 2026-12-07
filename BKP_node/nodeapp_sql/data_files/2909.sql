2909

Tue Oct 12 2021 10:58:31 GMT+0100 (GMT+01:00)

 oracle select first result

SELECT
  *
FROM
  (
    SELECT
      [ COLUMNS ]
    FROM
      [ TABLE ]
    ORDER BY
      [ DATE ] DESC
  )
WHERE
  ROWNUM = 1;
-- Oracle 12c: SELECT * FROM (SELECT [COLUMNS] FROM [TABLE] ORDER BY [DATE] DESC)      FETCH FIRST 1 ROW ONLY; SELECT * FROM (SELECT [COLUMNS] FROM [TABLE] ORDER BY [DATE] DESC)      FETCH FIRST 10 ROW ONLY; SELECT * FROM (SELECT [COLUMNS] FROM [TABLE] ORDER BY [DATE] DESC)      FETCH FIRST 10 ROWS ONLY;
-- NOTE: This is for Oracle/PLSQL only  -- > EXAMPLE select *  from CONSUMERS where ROWNUM <= 1  /* -- > SYNTAX select *  from {yourTable} where ROWNUM <= {number-of-rows}  */

