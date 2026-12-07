1122

Tue Oct 12 2021 10:55:28 GMT+0100 (GMT+01:00)

 get row number in mysql 5.5

set
  @ row_number: = 0;
SELECT
  @ row_number: = CASE
    WHEN @ customer_no = customerNumber THEN @ row_number + 1
    ELSE 1
  END AS num,
  @ customer_no: = customerNumber customerNumber,
  paymentDate,
  amount
FROM
  payments
ORDER BY
  customerNumber;

