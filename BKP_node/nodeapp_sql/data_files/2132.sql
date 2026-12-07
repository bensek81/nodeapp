2132

Tue Oct 12 2021 10:57:13 GMT+0100 (GMT+01:00)

 mysql filter by date mount

SELECT
  DATE_FORMAT(test_date, '%Y%m') AS date
FROM
  test_table;
SELECT
  *
FROM
  customers
WHERE
  birthday LIKE "2015/04/%";

