2135

Tue Oct 12 2021 10:57:13 GMT+0100 (GMT+01:00)

 mysql find duplicates in same table

SELECT
  name,
  COUNT(*) c
FROM
  table
GROUP BY
  name
HAVING
  c > 1;
SELECT
  col,
  COUNT(col)
FROM
  table_name
GROUP BY
  col
HAVING
  COUNT(col) > 1;
SELECT
  col1,
  COUNT(col1),
  col2,
  COUNT(col2)
FROM
  table_name
GROUP BY
  col1,
  col2
HAVING
  (COUNT(col1) > 1)
  AND (COUNT(col2) > 1);
# # Find ALL duplicate recods by value (without grouping them by value) # # # to find the duplicate,
# replace all instances of tableName with your table name #
and all instances of duplicateField with the field name
where
  you look for duplicates
SELECT
  t1.*
FROM
  tableName AS t1
  INNER JOIN(
    SELECT
      duplicateField
    FROM
      tableName
    GROUP BY
      duplicateField
    HAVING
      COUNT(duplicateField) > 1
  ) temp ON t1.duplicateField = temp.duplicateField
order by
  duplicateField
SELECT
  col,
  COUNT(col)
FROM
  table_name
GROUP BY
  col
HAVING
  COUNT(col) > 1;
Code language: SQL (Structured Query Language) (sql) # Duplicate rows
or row
INSERT INTO
  table (col1, col2, col3)
SELECT
  col1,
  col2,
  col3
FROM
  table
WHERE
  something...;

