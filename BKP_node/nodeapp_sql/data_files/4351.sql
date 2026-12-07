4351

Tue Oct 12 2021 11:00:58 GMT+0100 (GMT+01:00)

 sql where is not number

SELECT
  CustomerId
FROM
  CUSTOMER_TABLE
WHERE
  CustomerId ISNUMERIC(CustomerId) = 0 -- if you want to get only number try to change 0 to 1
SELECT
  ISNUMERIC(250) AS Result;

