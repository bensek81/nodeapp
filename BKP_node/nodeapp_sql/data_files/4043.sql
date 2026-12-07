4043

Tue Oct 12 2021 11:00:26 GMT+0100 (GMT+01:00)

 sql pagination offset

SELECT
  col1,
  col2,
...FROM...WHERE...ORDER BY -- this is a MUST there must be ORDER BY statement -- the paging comes here OFFSET     10 ROWS       -- skip 10 rows FETCH NEXT 10 ROWS ONLY; -- take 10 rows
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

