4130

Tue Oct 12 2021 11:00:36 GMT+0100 (GMT+01:00)

 sql select last id

#
Where
  the the column name is "ID"
  and table name is "tablename"
  and ID naming is increasing numerical value.SELECT *
FROM
  tablename
WHERE
  ID = (
    SELECT
      MAX(ID)
    FROM
      Table
  )
SELECT
  (
    SELECT
      *
    FROM
      tableName
    ORDER BY
      col1
    LIMIT
      1
  ) AS first,
  (
    SELECT
      *
    FROM
      tableName
    ORDER BY
      col1 DESC
    LIMIT
      1
  ) AS last;
SELECT
  MAX(id)
FROM
  < tablename >

