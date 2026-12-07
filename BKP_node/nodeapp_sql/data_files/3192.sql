3192

Tue Oct 12 2021 10:58:59 GMT+0100 (GMT+01:00)

 postgres remove foreign key constraint

ALTER TABLE
  your_tbl DROP constraint your_cnstrnt;
ALTER TABLE
  tbl_StudentMarks DISABLE TRIGGER ALL;
SET
  session_replication_role = replica;

