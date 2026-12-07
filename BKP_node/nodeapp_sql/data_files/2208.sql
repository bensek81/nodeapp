2208

Tue Oct 12 2021 10:57:20 GMT+0100 (GMT+01:00)

 mysql import from sql file

mysql - u username - p database_name < file.sql mysql - u username - p database_name < file.sql;
OR mysql > use db_name;
mysql > source file_name.sql;
mysql > use db_name;
mysql > source file_name.sql;
LOAD DATA INFILE "name.csv" INTO TABLE "TableName" FIELDS TERMINATED BY "sign" LINES TERMINATED BY "sign" IGNORE 1 LINES (columns);

