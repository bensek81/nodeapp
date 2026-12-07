3962

Tue Oct 12 2021 11:00:19 GMT+0100 (GMT+01:00)

 sql insert multiple rows from select

INSERT INTO
  table2 (name, email, phone)
SELECT
  name,
  email,
  phone
FROM
  table1;
INSERT INTO
  my_table
SELECT
  *
FROM
  source_table;
INSERT INTO
  my_table (a, b, c)
SELECT
  a,
  b,
  c
FROM
  source_table;
INSERT INTO
  my_table (a, b, c)
SELECT
  a,
  b,
  c
FROM
  source_table s
WHERE
  s.my_col >= 10;

