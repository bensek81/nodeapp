160

Tue Oct 12 2021 09:53:49 GMT+0000 (temps universel coordonné)

 MySQL import data from large CSV file

LOAD DATA INFILE 'data.csv'
INTO TABLE tbl_name FIELDS TERMINATED BY ','
ENCLOSED BY '"'
LINES TERMINATED BY '\r\n'
IGNORE 1 LINES;

