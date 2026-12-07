2083

Tue Oct 12 2021 10:57:08 GMT+0100 (GMT+01:00)

 mysql delete last row

DELETE FROM
  my_table
WHERE
  my_col_id = (
    SELECT
      MAX(my_col_id)
    FROM
      my_table
  );

