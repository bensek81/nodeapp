4295

Tue Oct 12 2021 11:00:52 GMT+0100 (GMT+01:00)

 sql sum if

/* Count the number of ColumnA lines where ColumnB is above 10 */
SELECT
  COLUMNA,
  SUM(
    CASE
      WHEN COLUMNB > 10 THEN 1
      ELSE 0
    END
  ) AS COUNT_ABOVE_TEN
FROM
  TABLEA
GROUP BY
  COLUMNA

