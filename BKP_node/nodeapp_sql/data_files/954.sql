954

Tue Oct 12 2021 10:55:11 GMT+0100 (GMT+01:00)

 duplicate record mysql

CREATE table ` duplicat ` LIKE ` orginal `;
INSERT ` duplicat `
SELECT
  *
FROM
  ` orginal `;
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
SELECT
  firstname,
  lastname,
  list.address
FROM
  list
  INNER JOIN (
    SELECT
      address
    FROM
      list
    GROUP BY
      address
    HAVING
      COUNT(id) > 1
  ) dup ON list.address = dup.address;
SELECT
  col,
  COUNT(col)
FROM
  table_name
GROUP BY
  col
HAVING
  COUNT(col) > 1;
Code language: SQL (Structured Query Language) (sql)

