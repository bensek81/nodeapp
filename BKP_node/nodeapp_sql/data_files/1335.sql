1335

Tue Oct 12 2021 10:55:49 GMT+0100 (GMT+01:00)

 how to duplicate table in mysql

CREATE TABLE IF NOT EXISTS new_table LIKE existing_table;
INSERT new_table
SELECT
  *
FROM
  existing_table;
CREATE table ` duplicat ` LIKE ` orginal `;
INSERT ` duplicat `
SELECT
  *
FROM
  ` orginal `;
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
# Duplicate rows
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
# Duplicate row
and change
values
  in the duplicated row
INSERT INTO
  table (col1, col2, col3) # manually insert data to the duplicated row
SELECT
  "new value",
  "new value",
  "new value"
FROM
  table
WHERE
  something...;

