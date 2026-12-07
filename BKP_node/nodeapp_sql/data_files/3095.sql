3095

Tue Oct 12 2021 10:58:49 GMT+0100 (GMT+01:00)

 pl sql case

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
CASE
  [ expression ]
  WHEN condition_1 THEN result_1
  WHEN condition_2 THEN result_2...WHEN condition_n THEN result_n
  ELSE result
END

