2372

Tue Oct 12 2021 10:57:36 GMT+0100 (GMT+01:00)

 mysql select inside sum

SELECT
  x.prod_name,
  SUM(x.total)
FROM
  (
    SELECT
      bp.prod_name,
      (
        SELECT
          SUM(wh.quantity) * bp.weight
        FROM
          bus_warehouse_entries wh
        WHERE
          bp.prod_code = wh.org_product_code
      ) AS total
    FROM
      bus_products bp
  ) x
GROUP BY
  x.prod_name

