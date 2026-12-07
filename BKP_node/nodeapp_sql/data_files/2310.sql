2310

Tue Oct 12 2021 10:57:30 GMT+0100 (GMT+01:00)

 mysql query date year

SELECT
  book_name,
  dt_of_pub,
  YEAR(dt_of_pub)
FROM
  book_mast
WHERE
  YEAR(dt_of_pub) > 2003;

