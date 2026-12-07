2881

Tue Oct 12 2021 10:58:28 GMT+0100 (GMT+01:00)

 oracle query ignore case in where clause

SELECT
  *
FROM
  my_table
WHERE
  upper(MY_COLUMN) = upper('My_String');

