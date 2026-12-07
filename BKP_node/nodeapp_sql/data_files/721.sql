721

Tue Oct 12 2021 10:54:47 GMT+0100 (GMT+01:00)

 create table with primary key auto increment in sql

CREATE TABLE table_name (
  id INT NOT NULL IDENTITY(1, 1),
  name NVARCHAR (100) NULL,
  school NVARCHAR (100) NULL,
  PRIMARY KEY (ID)
);

