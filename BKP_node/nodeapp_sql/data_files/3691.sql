3691

Tue Oct 12 2021 10:59:51 GMT+0100 (GMT+01:00)

 show tables mysql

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
Press CTRL + C to copy SHOW [ EXTENDED ] [ FULL ] TABLES [ {
FROM
  | IN } db_name ] [ LIKE 'pattern' |
WHERE
  expr ]

