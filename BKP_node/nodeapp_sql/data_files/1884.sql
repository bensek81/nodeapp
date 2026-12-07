1884

Tue Oct 12 2021 10:56:46 GMT+0100 (GMT+01:00)

 multiple like in sql

SELECT
  *
FROM
  my_table
WHERE
  (
    colA LIKE '%hello%'
    OR colB LIKE '%world%'
  );

