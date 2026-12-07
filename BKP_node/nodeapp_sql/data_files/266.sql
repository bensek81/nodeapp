266

Tue Oct 12 2021 10:54:00 GMT+0100 (GMT+01:00)

 Write a query to create an empty table from an existing table?

CREATE TABLE new_table AS (
  SELECT
    *
  FROM
    old_table
  WHERE
    1 = 2
);

