717

Tue Oct 12 2021 10:54:47 GMT+0100 (GMT+01:00)

 create table variable in sql stored procedure

DECLARE @ table_variable_name TABLE (
  Number int IDENTITY(1, 1),
  Id int not null,
  [ Name ] nvarchar(200) NULL,
  Amount decimal(38, 2) NULL
);
DECLARE @ product_name VARCHAR(MAX),
@ list_price DECIMAL(10, 2);

