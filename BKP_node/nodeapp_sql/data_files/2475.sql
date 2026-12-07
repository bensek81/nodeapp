2475

Tue Oct 12 2021 10:57:46 GMT+0100 (GMT+01:00)

 mysql trigger after update

CREATE TRIGGER after_sales_update AFTER
UPDATE
  ON sales FOR EACH ROW BEGIN IF OLD.quantity <> new.quantity THEN
INSERT INTO
  SalesChanges(salesId, beforeQuantity, afterQuantity)
VALUES
(old.id, old.quantity, new.quantity);
END IF;
END $ $

