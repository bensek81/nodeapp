3683

Tue Oct 12 2021 10:59:50 GMT+0100 (GMT+01:00)

 show table columns

-- MySQL DESCRIBE tableName; SHOW COLUMNS FROM tableName;  -- SQLite3 .schema tableName
DESCRIBE table1;
-- result: +----------------------+---------------------------+------+-----+-------------------+ | Field                | Type                      | Null | Key | Default           | Extra                                         | +----------------------+---------------------------+------+-----+-------------------+ | film_id              | smallint(5) unsigned      | NO   |     | 0                 |                                               | | title                | varchar(128)              | NO   |     | NULL              |                                               | | description          | text                      | YES  |     | NULL              |                                               | | release_year         | year(4)                   | YES  |     | NULL              |                                               | | language_id          | tinyint(3) unsigned       | NO   |     | NULL              |                                               | | original_language_id | tinyint(3) unsigned       | YES  |     | NULL              |                                               | | rental_duration      | tinyint(3) unsigned       | NO   |     | 3                 |                                               | | rental_rate          | decimal(4,2)              | NO   |     | 4.99              |

