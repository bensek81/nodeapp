2908

Tue Oct 12 2021 10:58:31 GMT+0100 (GMT+01:00)

 oracle select first 10 rows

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
-- NOTE: This is for Oracle/PLSQL only  -- > EXAMPLE select *  from CONSUMERS where ROWNUM <= 1  /* -- > SYNTAX select *  from {yourTable} where ROWNUM <= {number-of-rows}  */
SELECT
  *
FROM
  (
    SELECT
      DISTINCT APP_ID,
      NAME,
      STORAGE_GB,
      HISTORY_CREATED,
      TO_CHAR(HISTORY_DATE, 'DD.MM.YYYY') AS HISTORY_DATE
    FROM
      HISTORY
    WHERE
      STORAGE_GB IS NOT NULL
      AND APP_ID NOT IN (
        SELECT
          APP_ID
        FROM
          HISTORY
        WHERE
          TO_CHAR(HISTORY_DATE, 'DD.MM.YYYY') = '06.02.2009'
      )
    ORDER BY
      STORAGE_GB DESC
  )
WHERE
  ROWNUM <= 10

