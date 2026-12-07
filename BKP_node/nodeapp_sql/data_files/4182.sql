4182

Tue Oct 12 2021 11:00:41 GMT+0100 (GMT+01:00)

 sql server conditional where clause

select
  *
from
  transactionDetails
WHERE
  OrderID in (400376, 400379)
  AND (
    (
      TransactionDate <> ProcessingDate
      AND TransactionId in (2, 3, 9, 14, 15)
      OR (
        TransactionDate = ProcessingDate
        AND TransactionId in (2, 3, 9)
      )
    )

