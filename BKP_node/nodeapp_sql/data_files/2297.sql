2297

Tue Oct 12 2021 10:57:29 GMT+0100 (GMT+01:00)

 mysql output csv

-- If you are using linux,  SELECT id, filename FROM attachments INTO OUTFILE '/tmp/results.csv' FIELDS TERMINATED BY ',' ENCLOSED BY '"' LINES TERMINATED BY '\n'; -- and find the csv file /tmp
mysqldump db_name tbl_name;

