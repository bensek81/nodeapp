4065

Tue Oct 12 2021 11:00:29 GMT+0100 (GMT+01:00)

 sql query row number group by

SELECT
  Date,
  ROW_NUMBER() OVER (
    PARTITION BY Date
    ORDER By
      Date,
      Cat
  ) as ROW,
  Cat,
  Qty
FROM
  SOURCE

