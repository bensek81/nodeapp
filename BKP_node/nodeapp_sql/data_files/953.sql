953

Tue Oct 12 2021 10:55:11 GMT+0100 (GMT+01:00)

 dump mysql

mysqldump - u username - p database_name > data - dump.sql mysqldump - u username - p dbname > filename.sql # Syntax mysqldump - u [ username ] - p [ database - to - dump ] > [ database - to - receive ] # Pipe it ! Exporting DB
from
  external host mysqldump - u [ username ] - P [ port ] - h [ host ] [ database - to - dump ] | mysql - u root - h 127.0.0.1 [ database - to - receive ] # Export specific tables by typing the name after the targeted DB mysqldump - u [ username ] - P [ port ] - h [ host ] [ database - to - dump ] [ tabl1 ] [ table2 ] [ table3 ] | mysql - u root - h 127.0.0.1 [ database - to - receive ] mysql - u username - p dbname < filename.sql mysqldump - u username - p --skip-lock-tables database_name > path/filename.sql
  tar - xzOf your_db_dump.sql.tar.gz | mysql - u USERNAME - pPASSWORD your_database

