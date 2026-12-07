1204

Tue Oct 12 2021 10:55:37 GMT+0100 (GMT+01:00)

 how to add multiple condition in mysql query

SELECT
  suppliers.suppler_name,
  orders.order_id
FROM
  suppliers,
  orders
WHERE
  suppliers.supplier_id = orders.supplier_id
  AND suppliers.state = 'California';

