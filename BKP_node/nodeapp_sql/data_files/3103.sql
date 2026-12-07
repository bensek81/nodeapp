3103

Tue Oct 12 2021 10:58:50 GMT+0100 (GMT+01:00)

 pl sql insert into table

INSERT INTO
  categories (category_id, category_name)
VALUES
  (150, 'Miscellaneous');
INSERT INTO
  table (column1, column2,...column_n)
VALUES
  (expression1, expression2,...expression_n);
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

