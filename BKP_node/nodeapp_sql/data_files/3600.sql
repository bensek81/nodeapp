3600

Tue Oct 12 2021 10:59:42 GMT+0100 (GMT+01:00)

 select odd records sql

SELECT
  t.First,
  t.Last
FROM
  (
    SELECT
      *,
      Row_Number() OVER(
        ORDER BY
          First,
          Last
      ) AS RowNumber --Row_Number() starts with 1     FROM Table1 ) t WHERE t.RowNumber % 2 = 0 --Even --WHERE t.RowNumber % 2 = 1 --Odd

