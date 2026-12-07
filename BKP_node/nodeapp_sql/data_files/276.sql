276

Tue Oct 12 2021 10:54:01 GMT+0100 (GMT+01:00)

 add auto increment column to existing table mysql

ALTER TABLE
  ` users `
ADD
  ` id ` INT NOT NULL AUTO_INCREMENT PRIMARY KEY
ALTER TABLE
  ` users `
ADD
  ` id ` INT NOT NULL AUTO_INCREMENT UNIQUE FIRST
ALTER TABLE
  tbl_access
ADD
  COLUMN ` access_id ` int(10) NOT NULL PRIMARY KEY AUTO_INCREMENT FIRST

