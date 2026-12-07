2483

Tue Oct 12 2021 10:57:47 GMT+0100 (GMT+01:00)

 mysql two wheres

SELECT
  suppliers.suppler_name,
  orders.order_id
FROM
  suppliers,
  orders
WHERE
  suppliers.supplier_id = orders.supplier_id
  AND suppliers.state = 'California';

