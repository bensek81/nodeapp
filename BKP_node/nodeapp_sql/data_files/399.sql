399

Tue Oct 12 2021 10:54:14 GMT+0100 (GMT+01:00)

 auto increment column in mysql query results

ALTER TABLE
  ` users `
ADD
  ` id ` INT NOT NULL AUTO_INCREMENT PRIMARY KEY
ALTER TABLE
  ` users `
ADD
  ` id ` INT NOT NULL AUTO_INCREMENT UNIQUE FIRST
SET
  @ auto_increment = 0;
SELECT
  @ auto_increment: = @ auto_increment + 1 AS ` No `;

