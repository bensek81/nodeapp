1496

Tue Oct 12 2021 10:56:07 GMT+0100 (GMT+01:00)

 how to set an already made tables auto increment in mysql

# To
Set
  the value of auto increment in an already existing table use:
ALTER TABLE
  tables_name AUTO_INCREMENT = 500;
#
Or whatever number you desire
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

