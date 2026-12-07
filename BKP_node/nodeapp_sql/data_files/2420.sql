2420

Tue Oct 12 2021 10:57:41 GMT+0100 (GMT+01:00)

 mysql show table fields

SHOW COLUMNS
FROM
  mydb.mytable;
SELECT
  COLUMN_NAME
FROM
  INFORMATION_SCHEMA.COLUMNS
WHERE
  TABLE_SCHEMA = 'my_database'
  AND TABLE_NAME = 'my_table';
DESCRIBE table_name;
# To show table structure...DESCRIBE my_table;
Copied mysql > DESCRIBE pet;
+ ---------+-------------+------+-----+---------+-------+ | Field   | Type        | Null | Key | Default | Extra | +---------+-------------+------+-----+---------+-------+ | name    | varchar(20) | YES  |     | NULL    |       | | owner   | varchar(20) | YES  |     | NULL    |       | | species | varchar(20) | YES  |     | NULL    |       | | sex     | char(1)     | YES  |     | NULL    |       | | birth   | date        | YES  |     | NULL    |       | | death   | date        | YES  |     | NULL    |       | +---------+-------------+------+-----+---------+-------+

