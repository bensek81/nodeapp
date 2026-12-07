2255

Tue Oct 12 2021 10:57:25 GMT+0100 (GMT+01:00)

 mysql load csv into table

LOAD DATA INFILE 'c:/tmp/discounts.csv' INTO TABLE discounts FIELDS TERMINATED BY ',' ENCLOSED BY '"' LINES TERMINATED BY '\n' IGNORE 1 ROWS;

