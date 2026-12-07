2179

Tue Oct 12 2021 10:57:17 GMT+0100 (GMT+01:00)

 mysql get year from date

select
  *
from
  orders
where
  order_date >= DATE_SUB(NOW(), INTERVAL 1 YEAR);
YEAR(my_date)
SELECT
  book_name,
  dt_of_pub,
  YEAR(dt_of_pub)
FROM
  book_mast
WHERE
  YEAR(dt_of_pub) > 2003;

