1575

Tue Oct 12 2021 10:56:16 GMT+0100 (GMT+01:00)

 import Data in MySQL without using any other software

Convert file in.csv CREATE TABLE (name of the table you insert data in)(columns);
LOAD DATA INFILE "path\\name.csv" INTO TABLE (name of the table you insert data in) FIELDS TERMINATED BY "fields terminated by" LINES TERMINATED BY "lines terminated by" IGNORE (how many lines to ignore) LINES (columns)

