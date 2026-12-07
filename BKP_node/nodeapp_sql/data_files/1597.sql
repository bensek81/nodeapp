1597

Tue Oct 12 2021 10:56:18 GMT+0100 (GMT+01:00)

 import sql from terminal

mysql - u < username > - p < databasename > < < filename.sql > mysql > use db_name;
mysql >
SET
  autocommit = 0;
source the_sql_file.sql;
COMMIT;

