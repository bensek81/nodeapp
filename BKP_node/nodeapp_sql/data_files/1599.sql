1599

Tue Oct 12 2021 10:56:18 GMT+0100 (GMT+01:00)

 import sql via command line

mysql - u < username > - p < databasename > < < filename.sql > mysql > use db_name;
mysql >
SET
  autocommit = 0;
source the_sql_file.sql;
COMMIT;
use DATABASE_NAME source SQL_FILE_PATH e.g.use test source c: / / users.sql

