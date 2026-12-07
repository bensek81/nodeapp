542

Tue Oct 12 2021 10:54:29 GMT+0100 (GMT+01:00)

 command line mysql import

mysql - u username - p database_name < file.sql mysql - u username - p new_database < data - dump.sql mysql - u username - p database_name < file.sql;
OR mysql > use db_name;
mysql > source file_name.sql;
Source: https: / / www.programmingquest.com / 2018 / 08 / how - to - export - mysql - database - using.html open cmd
set
  mysql path in cmd
set
  path = c: \ wamp \ bin \ mysql \ mysql5.6.17 \ bin For database import (Restore): mysql - u YourUser - p YourDatabaseName < filename.sql

