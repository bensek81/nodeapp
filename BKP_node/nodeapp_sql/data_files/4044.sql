4044

Tue Oct 12 2021 11:00:27 GMT+0100 (GMT+01:00)

 sql pagination oracle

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

