3822

Tue Oct 12 2021 11:00:05 GMT+0100 (GMT+01:00)

 sql count null values in all columns

SELECT
  sum(
    CASE
      WHEN column_A IS NULL THEN 1
      ELSE 0
    END
  ) A,
  sum(
    CASE
      WHEN column_B IS NULL THEN 1
      ELSE 0
    END
  ) B
FROM
  my_table;

