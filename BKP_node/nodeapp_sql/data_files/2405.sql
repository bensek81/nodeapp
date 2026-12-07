2405

Tue Oct 12 2021 10:57:39 GMT+0100 (GMT+01:00)

 mysql show all tables

show tables;
SHOW TABLES;
# First,
select
  your database USE yourDb;
# Then,
simply SHOW TABLES;
Copied mysql > DESCRIBE pet;
+ ---------+-------------+------+-----+---------+-------+ | Field   | Type        | Null | Key | Default | Extra | +---------+-------------+------+-----+---------+-------+ | name    | varchar(20) | YES  |     | NULL    |       | | owner   | varchar(20) | YES  |     | NULL    |       | | species | varchar(20) | YES  |     | NULL    |       | | sex     | char(1)     | YES  |     | NULL    |       | | birth   | date        | YES  |     | NULL    |       | | death   | date        | YES  |     | NULL    |       | +---------+-------------+------+-----+---------+-------+
-- Select all:  SELECT * FROM Customers;
mysqlcheck - c mydatabasename - u root - p

