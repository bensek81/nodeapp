2875

Tue Oct 12 2021 10:58:27 GMT+0100 (GMT+01:00)

 oracle pagination query rownum

SELECT
  *
FROM
  (
    SELECT
      a.*,
      rownum rn
    FROM
      (
        SELECT
          *
        FROM
          ORDERS
        WHERE
          CustomerID LIKE 'A%'
        ORDER BY
          OrderDate DESC,
          ShippingDate DESC
      ) a
    WHERE
      rownum < ((pageNumber * pageSize) + 1)
  )
WHERE
  rn >= (((pageNumber -1) * pageSize) + 1);

