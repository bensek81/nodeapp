4613

Tue Oct 12 2021 11:01:26 GMT+0100 (GMT+01:00)

 upload database mysql command line

mysql - u username - p database_name < file.sql Note -1: It is better to use the full path of the SQL file file.sql.mysql > use db_name;
mysql > source file_name.sql;
Source: https: / / www.programmingquest.com / 2018 / 08 / how - to - export - mysql - database - using.html open cmd
set
  mysql path in cmd
set
  path = c: \ wamp \ bin \ mysql \ mysql5.6.17 \ bin For database import (Restore): mysql - u YourUser - p YourDatabaseName < filename.sql mysql > create database yourDatabaseName;
mysql > use yourDatabaseName;

