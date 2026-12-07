3162

Tue Oct 12 2021 10:58:56 GMT+0100 (GMT+01:00)

 postgres delete last row

DELETE FROM
  my_table
WHERE
  my_col_id = (
    SELECT
      MAX(my_col_id)
    FROM
      my_table
  );

