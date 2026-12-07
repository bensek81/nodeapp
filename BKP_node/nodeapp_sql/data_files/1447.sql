1447

Tue Oct 12 2021 10:56:01 GMT+0100 (GMT+01:00)

 how to put value in variable mysql

-- MySQL  SET @variable_name := value;
SET
  variable = (
    SELECT
      SUM(tax)
    FROM
      taxable_transactions
  );

