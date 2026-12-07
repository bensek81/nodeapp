3946

Tue Oct 12 2021 11:00:17 GMT+0100 (GMT+01:00)

 sql if clause within where clause

WHERE
  OrderNumber LIKE CASE
    WHEN IsNumeric(@ OrderNumber) = 1 THEN @ OrderNumber
    ELSE '%' + @ OrderNumber
  END

