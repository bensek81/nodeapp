3940

Tue Oct 12 2021 11:00:17 GMT+0100 (GMT+01:00)

 sql group by year

SELECT
  value1,
  extract(
    YEAR
    FROM
      my_date
  )
FROM
  my_table
GROUP BY
  value1,
  extract(
    YEAR
    FROM
      my_date
  );

