2217

Tue Oct 12 2021 10:57:21 GMT+0100 (GMT+01:00)

 mysql insert from local csv

LOAD DATA LOCAL INFILE 'abc.csv' INTO TABLE abc FIELDS TERMINATED BY ',' ENCLOSED BY '"' LINES TERMINATED BY '\n' IGNORE 1 LINES (col1, col2, col3, col4, col5...);

