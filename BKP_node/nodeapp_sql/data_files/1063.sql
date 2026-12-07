1063

Tue Oct 12 2021 10:55:22 GMT+0100 (GMT+01:00)

 functions with parameters SQL

USE tempdb;
GO DROP FUNCTION IF EXISTS dbo.GetOrderID;
DROP TABLE IF EXISTS OrdersTest;
GO CREATE TABLE OrdersTest (
  OrderID int IDENTITY,
  OrderType int,
  Qty int,
  ServiceSpeed int
);
GO CREATE FUNCTION GetOrderID (@ OrderType int = 0, @ ServiceSpeed int = 0, @ Qty int = 0) RETURNS int AS BEGIN RETURN (
  SELECT
    TOP 1 OrderID
  FROM
    OrdersTest
  WHERE
    OrderType = @ OrderType
    AND ServiceSpeed = @ ServiceSpeed
    AND Qty = @ Qty
);
END GO
SET
  @ OrderID = dbo.GetOrderID (default, default, default);
DECLARE @ OrderID int = NULL,
@ OrderType int = 1,
@ Qty int = 2,
@ ServiceSpeed int = 3;
INSERT INTO
  OrdersTest (OrderType, Qty, ServiceSpeed)
VALUES
  (@ OrderType, @ Qty, @ ServiceSpeed);
EXEC @ OrderID = dbo.GetOrderID @ OrderType = @ OrderType,
@ Qty = @ Qty,
@ ServiceSpeed = @ ServiceSpeed;
SELECT
  @ OrderID 'Using EXEC Syntax';
EXEC @ OrderID = dbo.GetOrderID @ OrderType = @ OrderType,
@ ServiceSpeed = @ Qty,
@ Qty = @ ServiceSpeed;

