676

Tue Oct 12 2021 10:54:42 GMT+0100 (GMT+01:00)

 create new table from existing table with data in sql server

INSERT INTO
  new_table
SELECT
  *
FROM
  old_table CREATE TABLE florist AS
SELECT
  *
FROM
  product
WHERE
  category = & rsquo;
flower & rsquo;
;

