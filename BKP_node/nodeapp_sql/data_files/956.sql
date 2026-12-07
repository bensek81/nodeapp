956

Tue Oct 12 2021 10:55:11 GMT+0100 (GMT+01:00)

 duplicate table sql

Multiple field =
SELECT
  username,
  email,
  COUNT(*)
FROM
  users
GROUP BY
  username,
  email
HAVING
  COUNT(*) > 1 Single field =
SELECT
  _column,
  COUNT(*)
FROM
  _table
GROUP BY
  _column
HAVING
  COUNT(*) > 1 CREATE TABLE new_table LIKE original_table;
INSERT INTO
  new_table
SELECT
  *
FROM
  original_table;
CREATE TABLE new_table LIKE original_table;
ALTER TABLE
  Table1
ADD
  SubCategory2 { Type of subcategory 1 } { NULL | NOT NULL }
UPDATE
  Table1
SET
  SubCategory2 = SubCategory;

