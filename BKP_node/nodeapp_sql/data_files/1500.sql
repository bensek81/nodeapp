1500

Tue Oct 12 2021 10:56:08 GMT+0100 (GMT+01:00)

 how to set up a trigger in sql

Create Trigger Product_Details_tr on Product_Details for Insert as being
insert into
  Product_Details_Audit_Log(audit_ID, update_time_stamp)
select
  Id,
  CURRENT_TIMESTAMP
from
  inserted
end CREATE TRIGGER Product_Details_tr BEFORE INSERT ON Product_Details FOR EACH ROW
SET
  NEW.User_ID = CURRENT_USER();

