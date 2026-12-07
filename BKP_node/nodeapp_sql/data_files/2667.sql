2667

Tue Oct 12 2021 10:58:06 GMT+0100 (GMT+01:00)

 oracle case

SELECT
  product_id,
  product_type_id,
  CASE
    product_type_id
    WHEN 1 THEN 'Book'
    WHEN 2 THEN 'Video'
    WHEN 3 THEN 'DVD'
    WHEN 4 THEN 'CD'
    ELSE 'Magazine'
  END
FROM
  products;

