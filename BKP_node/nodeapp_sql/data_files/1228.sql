1228

Tue Oct 12 2021 10:55:39 GMT+0100 (GMT+01:00)

 how to change the auto increment in existing table mysql

ALTER TABLE
  tbl_access
ADD
  COLUMN ` access_id ` int(10) NOT NULL PRIMARY KEY AUTO_INCREMENT FIRST

