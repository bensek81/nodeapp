1203

Tue Oct 12 2021 10:55:37 GMT+0100 (GMT+01:00)

 how to add more columns to a table in mysql

CREATE TABLE IF NOT EXISTS vendors (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255));
ALTER TABLE
  vendors
ADD
  COLUMN phone VARCHAR(15) AFTER name;

