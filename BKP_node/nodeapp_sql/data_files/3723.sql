3723

Tue Oct 12 2021 10:59:54 GMT+0100 (GMT+01:00)

 sql access UPDATE

--update query example  UPDATE table_name  SET column1 = value1, column2 = value2, ...  WHERE condition;
UPDATE
  Orders
SET
  OrderAmount = OrderAmount * 1.1,
  Freight = Freight * 1.03
WHERE
  ShipCountry = 'UK';

