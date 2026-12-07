3629

Tue Oct 12 2021 10:59:45 GMT+0100 (GMT+01:00)

 set a default value for a column in sqlite

CREATE TABLE Products (
  ProductId INTEGER PRIMARY KEY,
  ProductName,
  Price DEFAULT 0.00
);

