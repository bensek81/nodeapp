998

Tue Oct 12 2021 10:55:16 GMT+0100 (GMT+01:00)

 fetch first 10 rows in oracle sql developer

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
  ROWNUM >= 1
  AND ROWNUM <= 10;
-- Oracle 12c: SELECT * FROM (SELECT [COLUMNS] FROM [TABLE] ORDER BY [DATE] DESC)      FETCH FIRST 10 ROWS ONLY;

