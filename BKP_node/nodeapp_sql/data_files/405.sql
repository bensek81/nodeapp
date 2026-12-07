405

Tue Oct 12 2021 10:54:15 GMT+0100 (GMT+01:00)

 automaticaly add recoed in ssql

CREATE TRIGGER Product_Details_tr BEFORE INSERT ON Product_Details FOR EACH ROW
SET
  NEW.User_ID = CURRENT_USER();

