4254

Tue Oct 12 2021 11:00:48 GMT+0100 (GMT+01:00)

 sql server select top 2 of each group

SELECT
  *
FROM
  (
    SELECT
      column1,
      column2,
      cloumn3,
      row_number() over (
        PARTITION BY ColumnToGroupBy
        ORDER BY
          ColumnToOrderBy DESC
      ) AS TempColumnName
    FROM
      cities
  ) AS TempTableName
WHERE
  TempTableName <= 2

