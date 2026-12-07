3825

Tue Oct 12 2021 11:00:05 GMT+0100 (GMT+01:00)

 sql counter column

SELECT
  my_first_column,
  my_second_column,
  ROW_NUMBER() OVER (
    ORDER BY
      my_order_column
  ) AS Row_Counter
FROM
  my_table

