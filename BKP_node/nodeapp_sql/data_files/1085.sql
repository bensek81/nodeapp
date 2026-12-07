1085

Tue Oct 12 2021 10:55:25 GMT+0100 (GMT+01:00)

 get create table query existing table mysql

SHOW CREATE TABLE tablename Copied mysql > SHOW CREATE TABLE t \ G * * * * * * * * * * * * * * * * * * * * * * * * * * * 1.row * * * * * * * * * * * * * * * * * * * * * * * * * * * Table: t Create Table: CREATE TABLE ` t ` (
  ` id ` int(11) NOT NULL AUTO_INCREMENT,
  ` s ` char(60) DEFAULT NULL,
  PRIMARY KEY (` id `)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4

