1594

Tue Oct 12 2021 10:56:18 GMT+0100 (GMT+01:00)

 import sql file cli

mysql > use db_name;
mysql >
SET
  autocommit = 0;
source the_sql_file.sql;
COMMIT;

