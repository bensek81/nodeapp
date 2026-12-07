4352

Tue Oct 12 2021 11:00:58 GMT+0100 (GMT+01:00)

 sql where keyword

Filters results to only include data which meets the given condition.Example: Returns orders with a quantity of more than 1 item.SELECT *
FROM
  orders
WHERE
  quantity > 1;
SELECT
  id,
  category,
  location
FROM
  table
WHERE
  (
    category LIKE '%keyword%'
    OR location LIKE '%keyword%'
  )

