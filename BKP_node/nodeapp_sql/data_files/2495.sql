2495

Tue Oct 12 2021 10:57:48 GMT+0100 (GMT+01:00)

 mysql update set sum

UPDATE
  products p,
  (
    SELECT
      products_id,
      sum(attributes_stock) as mysum
    FROM
      products_attributes
    GROUP BY
      products_id
  ) as s
SET
  p.products_quantity = s.mysum
WHERE
  p.products_id = s.products_id

