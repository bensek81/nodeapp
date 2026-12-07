1992

Tue Oct 12 2021 10:56:58 GMT+0100 (GMT+01:00)

 mysql cli import database

# if your database is not locally hosted mysql - u username - p - h dbhost dbname < filename.sql mysql - u username - p database_name < file.sql mysql - u username - p new_database < data - dump.sql mysql - u username - p database_name < file.sql Note -1: It is better to use the full path of the SQL file file.sql.Note -2: Use - R
and --triggers to keep the routines and triggers of original database. 		They are not copied by default. Note-3 You may have to create the (empty) database from mysql if it  		doesn't exist already and the exported SQL don't          contain CREATE DATABASE (exported with --no-create-db or -n option),          before you can import it.
mysql > create database yourDatabaseName;
mysql > use yourDatabaseName;
mysql > use db_name;
mysql >
SET
  autocommit = 0;
source the_sql_file.sql;
COMMIT;

