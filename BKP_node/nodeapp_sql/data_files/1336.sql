1336

Tue Oct 12 2021 10:55:49 GMT+0100 (GMT+01:00)

 how to edit a value in acoulum for a table mysql cmd

mysql > DESCRIBE users;
+ ---------+------------------+------+-----+-------------------+-----------------------------+ | Field   | Type             | Null | Key | Default           | Extra                       | +---------+------------------+------+-----+-------------------+-----------------------------+ | id      | int(11)          | NO   | MUL | NULL              |                             | | name    | varchar(255)     | YES  |     | NULL              |                             | | address | varchar(10)      | YES  |     | NULL              |                             | | date    | timestamp        | NO   |     | CURRENTTIMESTAMP  | on update CURRENTTIMESTAMP  | | uid     | int(10) unsigned | NO   | PRI | NULL              | auto_increment              | +---------+------------------+------+-----+-------------------+-----------------------------+

