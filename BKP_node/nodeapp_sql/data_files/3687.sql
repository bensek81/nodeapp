3687

Tue Oct 12 2021 10:59:50 GMT+0100 (GMT+01:00)

 show table mysql

show tables;
DESCRIBE table_name;
# To show table structure...SHOW TABLES;
DESCRIBE my_table;
Copied mysql > SHOW CREATE TABLE t \ G * * * * * * * * * * * * * * * * * * * * * * * * * * * 1.row * * * * * * * * * * * * * * * * * * * * * * * * * * * Table: t Create Table: CREATE TABLE ` t ` (
  ` id ` int(11) NOT NULL AUTO_INCREMENT,
  ` s ` char(60) DEFAULT NULL,
  PRIMARY KEY (` id `)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 # First,
select
  your database USE yourDb;
# Then,
simply SHOW TABLES;

