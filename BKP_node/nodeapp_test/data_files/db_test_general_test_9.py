==============================
dump all data from the database table into a csv file. The FIELDS TERMINATED BY clause controls  
==============================
how to export table to csv in mysql stack overflow

mysql> SELECT * FROM db_test.search INTO OUTFILE '/var/lib/mysql-files/bkp1.csv' FIELDS TERMINATED BY ',';
or for more 
-- If you are using linux,

SELECT id, filename
FROM attachments
INTO OUTFILE '/tmp/results.csv'
FIELDS TERMINATED BY ','
ENCLOSED BY '"'
LINES TERMINATED BY '\n';
-- and find the csv file /tmp
  
==============================
9 at  Tue Sep 21 2021 23:43:14 GMT+0100 (GMT+01:00)
==============================
