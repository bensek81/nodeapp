4243

Tue Oct 12 2021 11:00:47 GMT+0100 (GMT+01:00)

 sql server reset auto increment

ALTER TABLE
  tmp AUTO_INCREMENT = 3;
DBCC CHECKIDENT (mytable, RESEED, 0)
ALTER TABLE
  tablename AUTO_INCREMENT = 1

