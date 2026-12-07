4628

Tue Oct 12 2021 11:01:27 GMT+0100 (GMT+01:00)

 using sum function in mysql for two diffrenet conditions

SELECT
  SUM(
    CASE
      WHEN status = 'Shipped' THEN quantityOrdered
    END
  ) qty_shipped,
  SUM(
    CASE
      WHEN status = 'Resolved' THEN quantityOrdered
    END
  ) qty_resolved,
  SUM(
    CASE
      WHEN status = 'Cancelled' THEN quantityOrdered
    END
  ) qty_cancelled,
  SUM(
    CASE
      WHEN status = 'On Hold' THEN quantityOrdered
    END
  ) qty_on_hold,
  SUM(
    CASE
      WHEN status = 'Disputed' THEN quantityOrdered
    END
  ) qty_on_disputed,
  SUM(
    CASE
      WHEN status = 'In Process' THEN quantityOrdered
    END
  ) qty_in_process
FROM
  orderdetails
  INNER JOIN orders USING (orderNumber);
SELECT
  sum(mark)
FROM
  ` student `

