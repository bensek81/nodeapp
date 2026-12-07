2424

Tue Oct 12 2021 10:57:41 GMT+0100 (GMT+01:00)

 mysql show tables in database

show tables;
DESCRIBE table_name;
# To show table structure...SHOW TABLES;
# First,
select
  your database USE yourDb;
# Then,
simply SHOW TABLES;
Copied mysql > DESCRIBE pet;
+ ---------+-------------+------+-----+---------+-------+ | Field   | Type        | Null | Key | Default | Extra | +---------+-------------+------+-----+---------+-------+ | name    | varchar(20) | YES  |     | NULL    |       | | owner   | varchar(20) | YES  |     | NULL    |       | | species | varchar(20) | YES  |     | NULL    |       | | sex     | char(1)     | YES  |     | NULL    |       | | birth   | date        | YES  |     | NULL    |       | | death   | date        | YES  |     | NULL    |       | +---------+-------------+------+-----+---------+-------+
-- Select all:  SELECT * FROM Customers;

