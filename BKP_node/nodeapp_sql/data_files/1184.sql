1184

Tue Oct 12 2021 10:55:34 GMT+0100 (GMT+01:00)

 how delete foreign key in mysql

ALTER TABLE
  jobs DROP FOREIGN KEY constraint_name
SET
  foreign_key_checks = 0;
ALTER TABLE
  Orders DROP FOREIGN KEY FK_PersonOrder;

