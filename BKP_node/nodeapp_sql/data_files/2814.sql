2814

Tue Oct 12 2021 10:58:21 GMT+0100 (GMT+01:00)

 oracle insert into where

INSERT INTO
  table (column1, column2,...column_n)
VALUES
  (expression1, expression2,...expression_n);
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
INSERT INTO
  table (column1, column2,...column_n)
SELECT
  expression1,
  expression2,
...expression_n
FROM
  source_table [
WHERE
  conditions ];

